import { NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { AdminService } from './admin.service.js';

describe('AdminService', () => {
  it('returns a customer profile with masked account details and ledger-derived balances', async () => {
    const user = {
      id: 'customer-1', email: 'person@example.test', createdAt: new Date('2026-01-01T00:00:00Z'),
      profile: { firstName: 'Taylor', lastName: 'Jones', phone: '+2348000000000', country: 'NG' },
      collectionAccount: { bankName: 'Example Bank', accountName: 'Taylor Jones', accountNumberLast4: '1234', currency: 'NGN', status: 'ACTIVE' },
      verifications: [{ id: 'kyc-1', provider: 'dojah', status: 'APPROVED', identityType: 'BVN', failureCode: null, startedAt: null, completedAt: null }],
      wallets: [{ id: 'wallet-1', name: 'Savings', category: 'Savings', targetMinor: 50000n, currency: 'NGN', createdAt: new Date(), ledgerAccountId: 'ledger-1' }],
      beneficiaries: [{ id: 'beneficiary-1', name: 'Recipient', bankName: 'Bank', accountNumberLast4: '4321', category: 'Bills', currency: 'NGN', createdAt: new Date(), splitRule: { isActive: true } }],
      splitRules: [], salaryReceipts: [],
    };
    const groupBy = vi.fn().mockResolvedValue([
      { ledgerAccountId: 'ledger-1', direction: 'CREDIT', _sum: { amountMinor: 12345n } },
      { ledgerAccountId: 'ledger-1', direction: 'DEBIT', _sum: { amountMinor: 2345n } },
    ]);
    const prisma = {
      user: { findUnique: vi.fn().mockResolvedValue(user) },
      ledgerEntry: { groupBy },
    } as unknown as PrismaService;
    const service = new AdminService(prisma);

    const result = await service.user('customer-1');

    expect(result.wallets[0].balanceMinor).toBe('10000');
    expect(result.collectionAccount).toMatchObject({ accountLast4: '1234' });
    expect(result.beneficiaries[0].accountLast4).toBe('4321');
    expect(JSON.stringify(result)).not.toContain('accountNumberCiphertext');
    expect(groupBy).toHaveBeenCalledWith(expect.objectContaining({ where: { ledgerAccountId: { in: ['ledger-1'] } } }));
  });

  it('does not return administrators as customer records', async () => {
    const prisma = { user: { findUnique: vi.fn().mockResolvedValue(null) } } as unknown as PrismaService;
    await expect(new AdminService(prisma).user('admin-1')).rejects.toBeInstanceOf(NotFoundException);
  });
});
