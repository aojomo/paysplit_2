var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { ConflictException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { createHash, randomUUID } from 'node:crypto';
import { Prisma } from '../../generated/prisma/client.js';
import { KycStatus, WebhookStatus } from '../../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { KYC_PROVIDER } from './kyc-provider.js';
const ACTIVE_STATUSES = [
    KycStatus.IN_PROGRESS,
    KycStatus.PENDING,
    KycStatus.REVIEW,
    KycStatus.REQUIRES_REVIEW,
];
const TERMINAL_STATUSES = [
    KycStatus.APPROVED,
    KycStatus.REJECTED,
    KycStatus.FAILED,
];
let KycService = class KycService {
    prisma;
    provider;
    constructor(prisma, provider) {
        this.prisma = prisma;
        this.provider = provider;
    }
    async profileBasics(userId) {
        const profile = await this.prisma.userProfile.findUnique({
            where: { userId },
            select: { country: true, phone: true },
        });
        return profile ?? { country: 'NG', phone: null };
    }
    async saveProfileBasics(userId, input) {
        return this.prisma.userProfile.upsert({
            where: { userId },
            create: { userId, country: input.country, phone: input.phone },
            update: { country: input.country, phone: input.phone },
            select: { country: true, phone: true },
        });
    }
    async status(userId) {
        const latest = await this.prisma.kYCVerification.findFirst({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            select: {
                id: true,
                provider: true,
                status: true,
                identityType: true,
                failureCode: true,
                consentedAt: true,
                startedAt: true,
                completedAt: true,
                updatedAt: true,
            },
        });
        return {
            ...(latest ?? {
                id: null,
                provider: null,
                status: KycStatus.NOT_STARTED,
                identityType: null,
                failureCode: null,
                consentedAt: null,
                startedAt: null,
                completedAt: null,
                updatedAt: null,
            }),
            providerConfigured: Boolean(this.provider.widgetConfig()),
        };
    }
    async submit(userId, identityType) {
        const config = this.provider.widgetConfig();
        if (!config)
            throw new ConflictException('KYC verification is not configured. Contact support to continue.');
        const verification = await this.prisma.$transaction(async (tx) => {
            await tx.$queryRaw `SELECT "id" FROM "User" WHERE "id"=${userId} FOR UPDATE`;
            const current = await tx.kYCVerification.findFirst({
                where: { userId },
                orderBy: { createdAt: 'desc' },
            });
            if (current?.status === KycStatus.APPROVED)
                throw new ConflictException('Identity verification is already approved');
            if (current && ACTIVE_STATUSES.includes(current.status))
                return current;
            const now = new Date();
            return tx.kYCVerification.create({
                data: {
                    userId,
                    provider: this.provider.name,
                    providerReference: randomUUID(),
                    identityType,
                    status: KycStatus.IN_PROGRESS,
                    consentedAt: now,
                    startedAt: now,
                },
            });
        });
        return {
            id: verification.id,
            status: verification.status,
            identityType: verification.identityType,
            provider: verification.provider,
            providerReference: verification.providerReference,
            widget: config,
        };
    }
    async refresh(userId, verificationId) {
        const verification = await this.prisma.kYCVerification.findFirst({
            where: { id: verificationId, userId, provider: this.provider.name },
        });
        if (!verification)
            throw new NotFoundException('KYC submission not found');
        if (!verification.providerReference)
            throw new ConflictException('KYC submission has no provider reference');
        const outcome = await this.provider.verify(verification.providerReference);
        await this.applyOutcome(verification.id, outcome);
        return this.status(userId);
    }
    async handleWebhook(rawBody, signature) {
        const event = this.provider.verifyWebhook(rawBody, signature);
        const eventId = `dojah:${createHash('sha256').update(rawBody).digest('hex')}`;
        const sanitized = {
            providerReference: event.referenceId,
            status: event.outcome.status,
            identityType: event.outcome.identityType ?? null,
            failureCode: event.outcome.failureCode ?? null,
        };
        try {
            return await this.prisma.$transaction(async (tx) => {
                await tx.webhookEvent.create({
                    data: {
                        provider: this.provider.name,
                        providerEventId: eventId,
                        eventType: 'kyc_widget',
                        status: WebhookStatus.RECEIVED,
                        payload: sanitized,
                    },
                });
                const verification = await tx.kYCVerification.findFirst({
                    where: {
                        provider: this.provider.name,
                        providerReference: event.referenceId,
                    },
                });
                if (!verification) {
                    await tx.webhookEvent.update({
                        where: {
                            provider_providerEventId: {
                                provider: this.provider.name,
                                providerEventId: eventId,
                            },
                        },
                        data: {
                            status: WebhookStatus.IGNORED,
                            errorCode: 'UNKNOWN_KYC_REFERENCE',
                            processedAt: new Date(),
                        },
                    });
                    return { accepted: true, ignored: true };
                }
                await this.applyOutcomeInTransaction(tx, verification.id, event.outcome);
                await tx.webhookEvent.update({
                    where: {
                        provider_providerEventId: {
                            provider: this.provider.name,
                            providerEventId: eventId,
                        },
                    },
                    data: { status: WebhookStatus.PROCESSED, processedAt: new Date() },
                });
                return { accepted: true, duplicate: false };
            });
        }
        catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002')
                return { accepted: true, duplicate: true };
            throw error;
        }
    }
    async applyOutcome(id, outcome) {
        return this.prisma.$transaction(async (tx) => {
            await tx.$queryRaw `SELECT "id" FROM "KYCVerification" WHERE "id"=${id} FOR UPDATE`;
            return this.applyOutcomeInTransaction(tx, id, outcome);
        });
    }
    async applyOutcomeInTransaction(tx, id, outcome) {
        const current = await tx.kYCVerification.findUnique({ where: { id } });
        if (!current)
            throw new NotFoundException('KYC submission not found');
        if (TERMINAL_STATUSES.includes(current.status))
            return current;
        const terminal = TERMINAL_STATUSES.includes(outcome.status);
        return tx.kYCVerification.update({
            where: { id },
            data: {
                status: outcome.status,
                ...(outcome.identityType ? { identityType: outcome.identityType } : {}),
                failureCode: outcome.failureCode ?? null,
                ...(terminal ? { completedAt: new Date() } : {}),
            },
        });
    }
};
KycService = __decorate([
    Injectable(),
    __param(1, Inject(KYC_PROVIDER)),
    __metadata("design:paramtypes", [PrismaService, Object])
], KycService);
export { KycService };
//# sourceMappingURL=kyc.service.js.map