import type { PaystackDedicatedAccount, PaystackTransfer, PaystackVerifiedTransaction } from './paystack.client.js';
export declare const PAYMENT_PROVIDER: unique symbol;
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
    }): Promise<{
        recipient_code: string;
    }>;
    initiateTransfer(input: {
        amountMinor: bigint;
        recipientCode: string;
        reference: string;
        reason: string;
    }): Promise<PaystackTransfer>;
    verifyTransfer(reference: string): Promise<PaystackTransfer>;
    simulateTransferOutcome?(input: {
        reference: string;
        amountMinor: bigint;
        currency: string;
    }, status: 'success' | 'failed'): Promise<PaystackTransfer>;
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
export declare function readPaymentConfiguration(env?: NodeJS.ProcessEnv): PaymentConfiguration;
export declare function paymentProviderName(configuration?: PaymentConfiguration): PaymentProviderName;
export declare function runtimeDatabaseUrl(env?: NodeJS.ProcessEnv): string | undefined;
