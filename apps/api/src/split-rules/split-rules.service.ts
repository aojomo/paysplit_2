import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateSplitRuleInput } from './split-rule.schemas.js';
@Injectable()
export class SplitRulesService {
  constructor(private readonly prisma: PrismaService) {}
  async list(userId: string) {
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
  async create(userId: string, input: CreateSplitRuleInput) {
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
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002')
        throw new ConflictException('This destination already has a split rule');
      throw error;
    }
  }
  async update(userId: string, id: string, input: CreateSplitRuleInput) {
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
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002')
        throw new ConflictException('This destination already has a split rule');
      throw error;
    }
  }
  async remove(userId: string, id: string) {
    const result = await this.prisma.splitRule.deleteMany({ where: { id, userId } });
    if (!result.count) throw new NotFoundException('Split rule not found');
    return { id, deleted: true };
  }
  private async assertDestinationOwned(userId: string, input: CreateSplitRuleInput) {
    if (input.destinationType === 'WALLET') {
      if (
        !(await this.prisma.wallet.findFirst({
          where: { id: input.destinationId, userId, isArchived: false },
        }))
      )
        throw new NotFoundException('Wallet not found');
      return;
    }
    if (
      !(await this.prisma.beneficiary.findFirst({
        where: { id: input.destinationId, userId, isArchived: false },
      }))
    )
      throw new NotFoundException('Beneficiary not found');
  }
  async pause(userId: string, id: string) {
    const result = await this.prisma.splitRule.updateMany({
      where: { id, userId },
      data: { isActive: false },
    });
    if (!result.count) throw new NotFoundException('Split rule not found');
    return { id, isActive: false };
  }
  async resume(userId: string, id: string) {
    const rule = await this.prisma.splitRule.findFirst({
      where: { id, userId },
      select: { id: true, walletId: true, beneficiaryId: true },
    });
    if (!rule) throw new NotFoundException('Split rule not found');

    if (rule.walletId) {
      const wallet = await this.prisma.wallet.findFirst({
        where: { id: rule.walletId, userId, isArchived: false },
        select: { id: true },
      });
      if (!wallet) throw new NotFoundException('Wallet not found');
    } else if (rule.beneficiaryId) {
      const beneficiary = await this.prisma.beneficiary.findFirst({
        where: { id: rule.beneficiaryId, userId, isArchived: false },
        select: { id: true },
      });
      if (!beneficiary) throw new NotFoundException('Beneficiary not found');
    } else {
      throw new NotFoundException('Split rule destination not found');
    }

    await this.prisma.splitRule.update({
      where: { id, userId },
      data: { isActive: true },
    });
    return { id, isActive: true };
  }
}
