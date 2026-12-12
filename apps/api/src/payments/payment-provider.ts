import type {
  PaystackDedicatedAccount,
  PaystackTransfer,
  PaystackVerifiedTransaction,
} from './paystack.client.js';

export const PAYMENT_PROVIDER = Symbol('PAYMENT_PROVIDER');

export type PaymentProviderName = 'PAYSTACK' | 'MOCK';

export type CollectionProvisioningInput = {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  providerCustomerCode?: string | null;
  onCustomerCode: (customerCode: string) => Promise<void>;
};

export type PaymentProvider = {
  readonly name: PaymentProviderName;
  provisionCollectionAccount(input: CollectionProvisioningInput): Promise<{
    customerCode?: string;
    account: PaystackDedicatedAccount | null;
  }>;
  verifyTransaction(reference: string): Promise<PaystackVerifiedTransaction>;
  createTransferRecipient(input: {
    name: string;
    accountNumber: string;
    bankCode: string;
    currency: string;
  }): Promise<{ recipient_code: string }>;
  initiateTransfer(input: {
    amountMinor: bigint;
    recipientCode: string;
    reference: string;
    reason: string;
  }): Promise<PaystackTransfer>;
  verifyTransfer(reference: string): Promise<PaystackTransfer>;
  simulateTransferOutcome?(
    input: { reference: string; amountMinor: bigint; currency: string },
    status: 'success' | 'failed',
  ): Promise<PaystackTransfer>;
  createSimulatedSalaryPayment?(amountMinor: bigint): {
    providerPaymentId: string;
    reference: string;
    providerEventId: string;
    confirmedAt: Date;
    amountMinor: bigint;
    currency: 'NGN';
  };
};

export type PaymentConfiguration = {
  provider: 'paystack' | 'mock';
  demoMode: boolean;
};

export function readPaymentConfiguration(
  env: NodeJS.ProcessEnv = process.env,
): PaymentConfiguration {
  const provider = env.PAYMENT_PROVIDER ?? 'paystack';
  const demoMode = env.PAYMENT_DEMO_MODE === 'true';
  if (provider !== 'paystack' && provider !== 'mock')
    throw new Error('PAYMENT_PROVIDER must be either paystack or mock');
  if (
    env.PAYMENT_DEMO_MODE !== undefined &&
    env.PAYMENT_DEMO_MODE !== 'true' &&
    env.PAYMENT_DEMO_MODE !== 'false'
  )
    throw new Error('PAYMENT_DEMO_MODE must be true or false');
  if (provider === 'mock' && !demoMode)
    throw new Error('Mock payments require PAYMENT_DEMO_MODE=true');
  if (provider === 'paystack' && demoMode)
    throw new Error('PAYMENT_DEMO_MODE=true requires PAYMENT_PROVIDER=mock');
  if (provider === 'mock') {
    const demoUrl = env.PAYMENT_DEMO_DATABASE_URL;
    if (!demoUrl) throw new Error('Mock payments require PAYMENT_DEMO_DATABASE_URL');
    if (env.DATABASE_URL && sameDatabase(env.DATABASE_URL, demoUrl))
      throw new Error('Mock payments require a database separate from DATABASE_URL');
  }
  return { provider, demoMode };
}

export function paymentProviderName(
  configuration = readPaymentConfiguration(),
): PaymentProviderName {
  return configuration.provider === 'mock' ? 'MOCK' : 'PAYSTACK';
}

export function runtimeDatabaseUrl(env: NodeJS.ProcessEnv = process.env): string | undefined {
  const configuration = readPaymentConfiguration(env);
  return configuration.provider === 'mock' ? env.PAYMENT_DEMO_DATABASE_URL : env.DATABASE_URL;
}

function sameDatabase(first: string, second: string): boolean {
  try {
    const left = new URL(first);
    const right = new URL(second);
    const leftProject = supabaseProjectReference(left);
    const rightProject = supabaseProjectReference(right);
    if (leftProject && rightProject && leftProject === rightProject) return true;
    return (
      left.hostname.toLowerCase() === right.hostname.toLowerCase() &&
      left.pathname === right.pathname
    );
  } catch {
    return first === second;
  }
}

function supabaseProjectReference(connection: URL) {
  const direct = connection.hostname.match(/^db\.([^.]+)\.supabase\.co$/i)?.[1];
  if (direct) return direct.toLowerCase();
  const poolerUser = decodeURIComponent(connection.username).match(/^postgres\.([^.]+)$/i)?.[1];
  return poolerUser?.toLowerCase();
}
