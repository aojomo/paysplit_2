import type { CollectionProvisioningInput, PaymentProvider } from './payment-provider.js';
import type { PaystackDedicatedAccount, PaystackTransfer, PaystackVerifiedTransaction } from './paystack.client.js';
export declare class MockPaymentProvider implements PaymentProvider {
    readonly name: "MOCK";
    provisionCollectionAccount(_input: CollectionProvisioningInput): Promise<{
        customerCode?: string;
        account: PaystackDedicatedAccount | null;
    }>;
    verifyTransaction(_reference: string): Promise<PaystackVerifiedTransaction>;
    createTransferRecipient(_input: {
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
    simulateTransferOutcome(input: {
        reference: string;
        amountMinor: bigint;
        currency: string;
    }, status: 'success' | 'failed'): Promise<PaystackTransfer>;
    createSimulatedSalaryPayment(amountMinor: bigint): {
        providerPaymentId: string;
        reference: string;
        providerEventId: string;
        confirmedAt: Date;
        amountMinor: bigint;
        currency: "NGN";
    };
}
