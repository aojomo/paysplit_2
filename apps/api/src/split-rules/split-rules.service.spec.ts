import { NotFoundException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import { PrismaService } from '../prisma/prisma.service.js';
import { SplitRulesService } from './split-rules.service.js';

describe('SplitRulesService mutations', () => {
  it('rejects a destination owned by a different user before updating the rule', async () => {
    const update = vi.fn();
    const prisma = {
      wallet: { findFirst: vi.fn().mockResolvedValue(null) },
      splitRule: { findFirst: vi.fn(), update },
    } as unknown as PrismaService;
    const service = new SplitRulesService(prisma);

    await expect(service.update('user-1', 'rule-1', {
      name: 'Rent', destinationType: 'WALLET', destinationId: 'wallet-other', method: 'FIXED',
      fixedMinor: '10000', priority: 1,
    })).rejects.toBeInstanceOf(NotFoundException);
    expect(update).not.toHaveBeenCalled();
  });

  it('deletes only a rule owned by the authenticated user', async () => {
    const deleteMany = vi.fn().mockResolvedValue({ count: 0 });
    const prisma = { splitRule: { deleteMany } } as unknown as PrismaService;
    const service = new SplitRulesService(prisma);

    await expect(service.remove('user-2', 'rule-1')).rejects.toBeInstanceOf(NotFoundException);
    expect(deleteMany).toHaveBeenCalledWith({ where: { id: 'rule-1', userId: 'user-2' } });
  });
});
