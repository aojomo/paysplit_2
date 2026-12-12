import { NotFoundException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import { PrismaService } from '../prisma/prisma.service.js';
import { WalletsService } from './wallets.service.js';

describe('WalletsService activity', () => {
  it('returns recent ledger entries for an owned Wallet as minor-unit strings', async () => {
    const findMany = vi.fn().mockResolvedValue([
      {
        id: 'entry-1',
        amountMinor: 62500n,
        currency: 'NGN',
        direction: 'CREDIT',
        createdAt: new Date('2026-12-09T10:00:00Z'),
        transaction: {
          reference: 'allocation-ref',
          description: 'Salary allocation to Rainy Day',
          allocation: { status: 'COMPLETED' },
        },
      },
    ]);
    const prisma = {
      wallet: {
        findFirst: vi.fn().mockResolvedValue({ id: 'wallet-1', ledgerAccountId: 'ledger-1' }),
      },
      ledgerEntry: { findMany, count: vi.fn().mockResolvedValue(1) },
    } as unknown as PrismaService;

    const result = await new WalletsService(prisma).activity('user-1', 'wallet-1');

    expect(result).toMatchObject({
      hasMore: false,
      items: [
        {
          id: 'entry-1',
          reference: 'allocation-ref',
          amountMinor: '62500',
          direction: 'CREDIT',
          status: 'COMPLETED',
        },
      ],
    });
    expect(findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { ledgerAccountId: 'ledger-1' }, skip: 0, take: 25 }),
    );
  });

  it('does not reveal activity for another user’s Wallet', async () => {
    const findMany = vi.fn();
    const prisma = {
      wallet: { findFirst: vi.fn().mockResolvedValue(null) },
      ledgerEntry: { findMany, count: vi.fn() },
    } as unknown as PrismaService;

    await expect(new WalletsService(prisma).activity('user-2', 'wallet-1')).rejects.toBeInstanceOf(
      NotFoundException,
    );
    expect(findMany).not.toHaveBeenCalled();
  });
});
