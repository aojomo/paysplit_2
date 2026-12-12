import { describe, expect, it, vi } from 'vitest';
import { ConflictException, UnprocessableEntityException } from '@nestjs/common';
import { DemoPaymentsService } from './demo-payments.service.js';

describe('DemoPaymentsService', () => {
  it('passes a server-generated payment through shared salary ingestion', async () => {
    const account = { id: 'mock-account-1' };
    const generated = {
      providerPaymentId: 'mock-payment-server',
      reference: 'mock-salary-server',
      providerEventId: 'mock-event-server',
      confirmedAt: new Date('2026-12-11T00:00:00Z'),
      amountMinor: 250_000n,
      currency: 'NGN' as const,
    };
    const provider = { name: 'MOCK', createSimulatedSalaryPayment: vi.fn(() => generated) };
    const tx = {};
    const execution = {
      recordVerifiedSalary: vi.fn().mockResolvedValue('execution-1'),
      dispatchPendingTransfers: vi.fn().mockResolvedValue(undefined),
      getExecution: vi.fn().mockResolvedValue({ id: 'execution-1' }),
    };
    const prisma = {
      collectionAccount: { findFirst: vi.fn().mockResolvedValue(account) },
      payment: { findUnique: vi.fn().mockResolvedValue(null) },
      $transaction: vi.fn(async (work: (value: unknown) => Promise<unknown>) => work(tx)),
    };
    const service = new DemoPaymentsService(prisma as never, execution as never, provider as never);

    const result = await service.createSalaryPayment('user-1', 250_000n, 'request-key-123');

    expect(result).toEqual({ id: 'execution-1' });
    expect(execution.recordVerifiedSalary).toHaveBeenCalledWith(
      tx,
      expect.objectContaining({
        userId: 'user-1',
        collectionAccountId: account.id,
        provider: 'MOCK',
        trigger: 'MOCK_DEMO',
        idempotencyKey: 'mock-in:user-1:request-key-123',
        providerEventId: generated.providerEventId,
        amountMinor: 250_000n,
      }),
    );
    expect(execution.dispatchPendingTransfers).toHaveBeenCalledWith('execution-1');
  });

  it('returns an existing idempotent payment without recording it again', async () => {
    const execution = {
      recordVerifiedSalary: vi.fn(),
      dispatchPendingTransfers: vi.fn().mockResolvedValue(undefined),
      getExecution: vi.fn().mockResolvedValue({ id: 'execution-prior' }),
    };
    const prisma = {
      collectionAccount: { findFirst: vi.fn().mockResolvedValue({ id: 'account-1' }) },
      payment: {
        findUnique: vi.fn().mockResolvedValue({
          provider: 'MOCK',
          salaryReceipt: {
            userId: 'user-1',
            collectionAccountId: 'account-1',
            amountMinor: 250_000n,
            splitExecution: { id: 'execution-prior' },
          },
        }),
      },
      $transaction: vi.fn(),
    };
    const provider = { name: 'MOCK', createSimulatedSalaryPayment: vi.fn() };
    const service = new DemoPaymentsService(prisma as never, execution as never, provider as never);

    await service.createSalaryPayment('user-1', 250_000n, 'request-key-123');

    expect(provider.createSimulatedSalaryPayment).not.toHaveBeenCalled();
    expect(execution.recordVerifiedSalary).not.toHaveBeenCalled();
  });

  it('rejects invalid and over-limit amounts before provider simulation', async () => {
    const provider = { name: 'MOCK', createSimulatedSalaryPayment: vi.fn() };
    const service = new DemoPaymentsService({} as never, {} as never, provider as never);

    await expect(service.createSalaryPayment('user-1', 0n, 'request-key-123')).rejects.toThrow(
      UnprocessableEntityException,
    );
    await expect(
      service.createSalaryPayment('user-1', 500_000_001n, 'request-key-123'),
    ).rejects.toThrow('500,000,000 kobo');
    expect(provider.createSimulatedSalaryPayment).not.toHaveBeenCalled();
  });

  it('requires an active mock account owned by the authenticated user', async () => {
    const provider = {
      name: 'MOCK',
      createSimulatedSalaryPayment: vi.fn(),
    };
    const prisma = {
      collectionAccount: { findFirst: vi.fn().mockResolvedValue(null) },
    };
    const service = new DemoPaymentsService(prisma as never, {} as never, provider as never);

    await expect(
      service.createSalaryPayment('user-1', 100_000n, 'request-key-123'),
    ).rejects.toThrow(ConflictException);
    expect(provider.createSimulatedSalaryPayment).not.toHaveBeenCalled();
    expect(prisma.collectionAccount.findFirst).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({ userId: 'user-1', provider: 'MOCK' }),
      }),
    );
  });
});
