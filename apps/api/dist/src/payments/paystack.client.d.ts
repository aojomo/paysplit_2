import type { CollectionProvisioningInput, PaymentProvider } from './payment-provider.js';
export type PaystackResponse<T> = {
    status: boolean;
    message?: string;
    data: T;
};
export declare class PaystackClient implements PaymentProvider {
    readonly name: "PAYSTACK";
    provisionCollectionAccount(input: CollectionProvisioningInput): Promise<{
        customerCode: string;
        account: PaystackDedicatedAccount | null;
    }>;
    private secretKey;
    request<T>(path: string, init?: {
        method?: 'GET' | 'POST';
        body?: unknown;
    }): Promise<T>;
    createCustomer(input: {
        email: string;
        firstName: string;
        lastName: string;
        phone: string;
    }): Promise<{
        id: number;
        customer_code: string;
    }>;
    createDedicatedAccount(customerCode: string): Promise<PaystackDedicatedAccount>;
    fetchCustomer(customerCode: string): Promise<{
        customer_code: string;
        dedicated_account?: PaystackDedicatedAccount | null;
    }>;
    fetchCustomerByEmail(email: string): Promise<{
        customer_code: string;
        dedicated_account?: PaystackDedicatedAccount | null;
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
}
export declare class PaystackHttpError extends Error {
    readonly statusCode: number;
    constructor(statusCode: number, message: string);
}
export type PaystackDedicatedAccount = {
    id: number;
    account_name: string;
    account_number: string;
    assigned: boolean;
    active: boolean;
    currency: string;
    bank?: {
        name?: string;
        slug?: string;
    };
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
    authorization?: {
        receiver_bank_account_number?: string;
        channel?: string;
    };
    customer?: {
        customer_code?: string;
        email?: string;
    };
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
