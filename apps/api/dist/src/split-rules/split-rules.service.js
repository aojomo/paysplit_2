var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
let SplitRulesService = class SplitRulesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async list(userId) {
        const rules = await this.prisma.splitRule.findMany({
            where: { userId },
            include: {
                wallet: { select: { id: true, name: true } },
                beneficiary: { select: { id: true, name: true } },
            },
            orderBy: [{ priority: 'asc' }, { createdAt: 'asc' }, { id: 'asc' }],
        });
        return rules.map((rule) => ({
            ...rule,
            fixedMinor: rule.fixedMinor?.toString() ?? null,
        }));
    }
    async create(userId, input) {
        await this.assertDestinationOwned(userId, input);
        try {
            const rule = await this.prisma.splitRule.create({
                data: {
                    userId,
                    name: input.name,
                    method: input.method,
                    fixedMinor: input.method === 'FIXED' ? BigInt(input.fixedMinor) : null,
                    percentageBps: input.method === 'PERCENTAGE' ? input.percentageBps : null,
                    priority: input.priority,
                    walletId: input.destinationType === 'WALLET' ? input.destinationId : null,
                    beneficiaryId: input.destinationType === 'BENEFICIARY' ? input.destinationId : null,
                },
                include: { wallet: true, beneficiary: true },
            });
            return { ...rule, fixedMinor: rule.fixedMinor?.toString() ?? null };
        }
        catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002')
                throw new ConflictException('This destination already has a split rule');
            throw error;
        }
    }
    async update(userId, id, input) {
        await this.assertDestinationOwned(userId, input);
        if (!(await this.prisma.splitRule.findFirst({ where: { id, userId }, select: { id: true } })))
            throw new NotFoundException('Split rule not found');
        try {
            const rule = await this.prisma.splitRule.update({
                where: { id, userId },
                data: {
                    name: input.name,
                    method: input.method,
                    fixedMinor: input.method === 'FIXED' ? BigInt(input.fixedMinor) : null,
                    percentageBps: input.method === 'PERCENTAGE' ? input.percentageBps : null,
                    priority: input.priority,
                    walletId: input.destinationType === 'WALLET' ? input.destinationId : null,
                    beneficiaryId: input.destinationType === 'BENEFICIARY' ? input.destinationId : null,
                },
                include: {
                    wallet: { select: { id: true, name: true } },
                    beneficiary: { select: { id: true, name: true } },
                },
            });
            return { ...rule, fixedMinor: rule.fixedMinor?.toString() ?? null };
        }
        catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002')
                throw new ConflictException('This destination already has a split rule');
            throw error;
        }
    }
    async remove(userId, id) {
        const result = await this.prisma.splitRule.deleteMany({ where: { id, userId } });
        if (!result.count)
            throw new NotFoundException('Split rule not found');
        return { id, deleted: true };
    }
    async assertDestinationOwned(userId, input) {
        if (input.destinationType === 'WALLET') {
            if (!(await this.prisma.wallet.findFirst({
                where: { id: input.destinationId, userId, isArchived: false },
            })))
                throw new NotFoundException('Wallet not found');
            return;
        }
        if (!(await this.prisma.beneficiary.findFirst({
            where: { id: input.destinationId, userId, isArchived: false },
        })))
            throw new NotFoundException('Beneficiary not found');
    }
    async pause(userId, id) {
        const result = await this.prisma.splitRule.updateMany({
            where: { id, userId },
            data: { isActive: false },
        });
        if (!result.count)
            throw new NotFoundException('Split rule not found');
        return { id, isActive: false };
    }
    async resume(userId, id) {
        const rule = await this.prisma.splitRule.findFirst({
            where: { id, userId },
            select: { id: true, walletId: true, beneficiaryId: true },
        });
        if (!rule)
            throw new NotFoundException('Split rule not found');
        if (rule.walletId) {
            const wallet = await this.prisma.wallet.findFirst({
                where: { id: rule.walletId, userId, isArchived: false },
                select: { id: true },
            });
            if (!wallet)
                throw new NotFoundException('Wallet not found');
        }
        else if (rule.beneficiaryId) {
            const beneficiary = await this.prisma.beneficiary.findFirst({
                where: { id: rule.beneficiaryId, userId, isArchived: false },
                select: { id: true },
            });
            if (!beneficiary)
                throw new NotFoundException('Beneficiary not found');
        }
        else {
            throw new NotFoundException('Split rule destination not found');
        }
        await this.prisma.splitRule.update({
            where: { id, userId },
            data: { isActive: true },
        });
        return { id, isActive: true };
    }
};
SplitRulesService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], SplitRulesService);
export { SplitRulesService };
//# sourceMappingURL=split-rules.service.js.map