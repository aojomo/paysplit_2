import {
  Injectable,
  ServiceUnavailableException,
  UnprocessableEntityException,
} from '@nestjs/common';
import type { CollectionProvisioningInput, PaymentProvider } from './payment-provider.js';

export type PaystackResponse<T> = {
  status: boolean;
  message?: string;
  data: T;
};

@Injectable()
export class PaystackClient implements PaymentProvider {
  readonly name = 'PAYSTACK' as const;

  async provisionCollectionAccount(input: CollectionProvisioningInput) {
    let customerCode = input.providerCustomerCode ?? undefined;
    if (!customerCode) {
      let customer: Awaited<ReturnType<PaystackClient['fetchCustomerByEmail']>> | null = null;
      try {
        customer = await this.fetchCustomerByEmail(input.email);
      } catch (error) {
        if (!(error instanceof PaystackHttpError && error.statusCode === 404)) throw error;
      }
      customer ??= await this.createCustomer(input);
      customerCode = customer.customer_code;
      await input.onCustomerCode(customerCode);
    }
    const customer = await this.fetchCustomer(customerCode);
    const account =
      customer.dedicated_account?.assigned &&
      customer.dedicated_account.active &&
      customer.dedicated_account.account_number
        ? customer.dedicated_account
        : await this.createDedicatedAccount(customerCode);
    return {
      customerCode,
      account: account.assigned && account.active && account.account_number ? account : null,
    };
  }

  private secretKey(): string {
    const key = process.env.PAYSTACK_SECRET_KEY;
    if (process.env.PAYSTACK_MODE !== 'test' || !key?.startsWith('sk_test_'))
      throw new ServiceUnavailableException('Paystack test mode is not configured');
    return key;
  }

  async request<T>(
    path: string,
    init: { method?: 'GET' | 'POST'; body?: unknown } = {},
  ): Promise<T> {
    const key = this.secretKey();
    let response: Response;
    try {
      response = await fetch(`https://api.paystack.co${path}`, {
        method: init.method ?? 'GET',
        headers: {
          Authorization: `Bearer ${key}`,
          'Content-Type': 'application/json',
        },
        body: init.body === undefined ? undefined : JSON.stringify(init.body),
        signal: AbortSignal.timeout(15000),
      });
    } catch {
      throw new ServiceUnavailableException(
        'Paystack request outcome is uncertain; reconcile before retrying a transfer',
      );
    }
    const payload = (await response.json().catch(() => null)) as PaystackResponse<T> | null;
    if (!response.ok || !payload?.status || payload.data === undefined)
      throw new PaystackHttpError(response.status, payload?.message ?? 'Paystack request failed');
    return payload.data;
  }

  createCustomer(input: { email: string; firstName: string; lastName: string; phone: string }) {
    return this.request<{ id: number; customer_code: string }>('/customer', {
      method: 'POST',
      body: {
        email: input.email,
        first_name: input.firstName,
        last_name: input.lastName,
        phone: input.phone,
      },
    });
  }
  createDedicatedAccount(customerCode: string) {
    return this.request<PaystackDedicatedAccount>('/dedicated_account', {
      method: 'POST',
      body: { customer: customerCode, preferred_bank: 'test-bank' },
    });
  }
  fetchCustomer(customerCode: string) {
    return this.request<{
      customer_code: string;
      dedicated_account?: PaystackDedicatedAccount | null;
    }>(`/customer/${encodeURIComponent(customerCode)}`);
  }
  fetchCustomerByEmail(email: string) {
    return this.request<{
      customer_code: string;
      dedicated_account?: PaystackDedicatedAccount | null;
    }>(`/customer/${encodeURIComponent(email)}`);
  }
  verifyTransaction(reference: string) {
    return this.request<PaystackVerifiedTransaction>(
      `/transaction/verify/${encodeURIComponent(reference)}`,
    );
  }
  createTransferRecipient(input: {
    name: string;
    accountNumber: string;
    bankCode: string;
    currency: string;
  }) {
    return this.request<{ recipient_code: string }>('/transferrecipient', {
      method: 'POST',
      body: {
        type: 'nuban',
        name: input.name,
        account_number: input.accountNumber,
        bank_code: input.bankCode,
        currency: input.currency,
      },
    });
  }
  initiateTransfer(input: {
    amountMinor: bigint;
    recipientCode: string;
    reference: string;
    reason: string;
  }) {
    if (input.amountMinor <= BigInt(0) || input.amountMinor > BigInt(Number.MAX_SAFE_INTEGER))
      throw new UnprocessableEntityException(
        'Transfer amount must be a positive safe integer in minor units',
      );
    if (!/^[a-z0-9_-]{16,50}$/.test(input.reference))
      throw new UnprocessableEntityException(
        'Transfer reference must be 16 to 50 lowercase letters, numbers, underscores, or hyphens',
      );
    return this.request<PaystackTransfer>('/transfer', {
      method: 'POST',
      body: {
        source: 'balance',
        amount: Number(input.amountMinor),
        recipient: input.recipientCode,
        reference: input.reference,
        reason: input.reason,
      },
    });
  }
  verifyTransfer(reference: string) {
    return this.request<PaystackTransfer>(`/transfer/verify/${encodeURIComponent(reference)}`);
  }
}

export class PaystackHttpError extends Error {
  constructor(
    readonly statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = 'PaystackHttpError';
  }
}

export type PaystackDedicatedAccount = {
  id: number;
  account_name: string;
  account_number: string;
  assigned: boolean;
  active: boolean;
  currency: string;
  bank?: { name?: string; slug?: string };
};
export type PaystackVerifiedTransaction = {
  id: number;
  reference: string;
  status: string;
  amount: number;
  currency: string;
  domain: string;
  channel: string;
  paid_at?: string | null;
  authorization?: { receiver_bank_account_number?: string; channel?: string };
  customer?: { customer_code?: string; email?: string };
};
export type PaystackTransfer = {
  id: number;
  reference: string;
  transfer_code?: string;
  status: 'pending' | 'success' | 'failed' | 'reversed';
  amount: number;
  currency: string;
  domain: string;
};
