import { describe, expect, it } from 'vitest';
import { MockPaymentProvider } from './mock-payment.provider.js';

describe('MockPaymentProvider', () => {
  it('does not create a bank account number or external account identity', async () => {
    const provider = new MockPaymentProvider();
    const result = await provider.provisionCollectionAccount({
      email: 'demo@example.test',
      firstName: 'Demo',
      lastName: 'User',
      phone: '+2348000000000',
      onCustomerCode: async () => undefined,
    });
    expect(result.account).toBeNull();
    expect(result.customerCode).toBeUndefined();
  });

  it('starts transfers pending and returns explicitly selected simulated outcomes', async () => {
    const provider = new MockPaymentProvider();
    const initiated = await provider.initiateTransfer({
      amountMinor: 250_000n,
      recipientCode: 'demo-only',
      reference: 'ps-allocation-1',
      reason: 'demo',
    });
    expect(initiated.status).toBe('pending');

    const successful = await provider.simulateTransferOutcome(
      { reference: initiated.reference, amountMinor: 250_000n, currency: 'NGN' },
      'success',
    );
    expect(successful).toMatchObject({ status: 'success', domain: 'test', amount: 250_000 });
    expect(successful.reference).toBe(initiated.reference);
  });

  it('generates server-side salary references and event IDs', () => {
    const provider = new MockPaymentProvider();
    const first = provider.createSimulatedSalaryPayment(250_000n);
    const second = provider.createSimulatedSalaryPayment(250_000n);
    expect(first).toMatchObject({ amountMinor: 250_000n, currency: 'NGN' });
    expect(first.providerPaymentId).not.toBe(second.providerPaymentId);
    expect(first.providerEventId).not.toBe(second.providerEventId);
    expect(first.reference).toMatch(/^mock-salary-/);
  });
});
