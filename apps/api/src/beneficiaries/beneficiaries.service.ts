import { Injectable, NotFoundException } from '@nestjs/common';
import { LedgerAccountType } from '../../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { encryptPayoutAccount } from './payout-crypto.js';
import type { CreateBeneficiaryInput } from './beneficiary.schemas.js';
@Injectable()
export class BeneficiariesService {
  constructor(private readonly prisma: PrismaService) {}
  async create(userId: string, input: CreateBeneficiaryInput) {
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
  list(userId: string) {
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
  async archive(userId: string, id: string) {
    const item = await this.prisma.beneficiary.findFirst({
      where: { id, userId, isArchived: false },
      select: { id: true },
    });
    if (!item) throw new NotFoundException('Beneficiary not found');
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
}
