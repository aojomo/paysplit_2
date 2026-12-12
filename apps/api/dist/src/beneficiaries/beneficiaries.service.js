var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { LedgerAccountType } from '../../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { encryptPayoutAccount } from './payout-crypto.js';
let BeneficiariesService = class BeneficiariesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, input) {
        const item = await this.prisma.beneficiary.create({
            data: {
                user: { connect: { id: userId } },
                name: input.name,
                category: input.category,
                bankCode: input.bankCode,
                bankName: input.bankName,
                accountName: input.accountName,
                accountNumberCiphertext: encryptPayoutAccount(input.accountNumber),
                accountNumberLast4: input.accountNumber.slice(-4),
                narration: input.narration,
                currency: input.currency,
                ledgerAccount: {
                    create: {
                        user: { connect: { id: userId } },
                        name: 'Beneficiary clearing ' + input.name,
                        type: LedgerAccountType.BENEFICIARY_CLEARING,
                        currency: input.currency,
                    },
                },
            },
            select: {
                id: true,
                name: true,
                category: true,
                bankCode: true,
                bankName: true,
                accountName: true,
                accountNumberLast4: true,
                narration: true,
                currency: true,
                isArchived: true,
                createdAt: true,
            },
        });
        return item;
    }
    list(userId) {
        return this.prisma.beneficiary.findMany({
            where: { userId, isArchived: false },
            select: {
                id: true,
                name: true,
                category: true,
                bankCode: true,
                bankName: true,
                accountName: true,
                accountNumberLast4: true,
                narration: true,
                currency: true,
                createdAt: true,
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async archive(userId, id) {
        const item = await this.prisma.beneficiary.findFirst({
            where: { id, userId, isArchived: false },
            select: { id: true },
        });
        if (!item)
            throw new NotFoundException('Beneficiary not found');
        await this.prisma.$transaction([
            this.prisma.beneficiary.update({
                where: { id },
                data: { isArchived: true },
            }),
            this.prisma.splitRule.updateMany({
                where: { beneficiaryId: id },
                data: { isActive: false },
            }),
        ]);
        return { id, archived: true };
    }
};
BeneficiariesService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], BeneficiariesService);
export { BeneficiariesService };
//# sourceMappingURL=beneficiaries.service.js.map