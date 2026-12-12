import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { CollectionProvisioningInput, PaymentProvider } from './payment-provider.js';
import type {
  PaystackDedicatedAccount,
  PaystackTransfer,
  PaystackVerifiedTransaction,
} from './paystack.client.js';

@Injectable()
export class MockPaymentProvider implements PaymentProvider {
  readonly name = 'MOCK' as const;

  async provisionCollectionAccount(_input: CollectionProvisioningInput): Promise<{
    customerCode?: string;
    account: PaystackDedicatedAccount | null;
  }> {
    return { account: null };
  }

  async verifyTransaction(_reference: string): Promise<PaystackVerifiedTransaction> {
    throw new Error('Mock salary payments are generated through the authenticated demo flow');
  }

  async createTransferRecipient(_input: {
    name: string;
    accountNumber: string;
    bankCode: string;
    currency: string;
  }) {
    return { recipient_code: `mock_recipient_${randomUUID()}` };
  }

  async initiateTransfer(input: {
    amountMinor: bigint;
    recipientCode: string;
    reference: string;
    reason: string;
  }): Promise<PaystackTransfer> {
    return {
      id: 1,
      reference: input.reference,
      transfer_code: `mock_transfer_${randomUUID()}`,
      status: 'pending',
      amount: Number(input.amountMinor),
      currency: 'NGN',
      domain: 'test',
    };
  }

  async verifyTransfer(reference: string): Promise<PaystackTransfer> {
    return {
      id: 1,
      reference,
      status: 'pending',
      amount: 0,
      currency: 'NGN',
      domain: 'test',
    };
  }

  async simulateTransferOutcome(
    input: { reference: string; amountMinor: bigint; currency: string },
    status: 'success' | 'failed',
  ): Promise<PaystackTransfer> {
    return {
      id: 1,
      reference: input.reference,
      transfer_code: `mock_transfer_${randomUUID()}`,
      status,
      amount: Number(input.amountMinor),
      currency: input.currency,
      domain: 'test',
    };
  }

  createSimulatedSalaryPayment(amountMinor: bigint) {
    const id = randomUUID();
    return {
      providerPaymentId: `mock-payment-${id}`,
      reference: `mock-salary-${id}`,
      providerEventId: `mock-event-${id}`,
      confirmedAt: new Date(),
      amountMinor,
      currency: 'NGN' as const,
    };
  }
}
