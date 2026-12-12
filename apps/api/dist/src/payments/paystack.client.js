var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable, ServiceUnavailableException, UnprocessableEntityException, } from '@nestjs/common';
let PaystackClient = class PaystackClient {
    name = 'PAYSTACK';
    async provisionCollectionAccount(input) {
        let customerCode = input.providerCustomerCode ?? undefined;
        if (!customerCode) {
            let customer = null;
            try {
                customer = await this.fetchCustomerByEmail(input.email);
            }
            catch (error) {
                if (!(error instanceof PaystackHttpError && error.statusCode === 404))
                    throw error;
            }
            customer ??= await this.createCustomer(input);
            customerCode = customer.customer_code;
            await input.onCustomerCode(customerCode);
        }
        const customer = await this.fetchCustomer(customerCode);
        const account = customer.dedicated_account?.assigned &&
            customer.dedicated_account.active &&
            customer.dedicated_account.account_number
            ? customer.dedicated_account
            : await this.createDedicatedAccount(customerCode);
        return {
            customerCode,
            account: account.assigned && account.active && account.account_number ? account : null,
        };
    }
    secretKey() {
        const key = process.env.PAYSTACK_SECRET_KEY;
        if (process.env.PAYSTACK_MODE !== 'test' || !key?.startsWith('sk_test_'))
            throw new ServiceUnavailableException('Paystack test mode is not configured');
        return key;
    }
    async request(path, init = {}) {
        const key = this.secretKey();
        let response;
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
        }
        catch {
            throw new ServiceUnavailableException('Paystack request outcome is uncertain; reconcile before retrying a transfer');
        }
        const payload = (await response.json().catch(() => null));
        if (!response.ok || !payload?.status || payload.data === undefined)
            throw new PaystackHttpError(response.status, payload?.message ?? 'Paystack request failed');
        return payload.data;
    }
    createCustomer(input) {
        return this.request('/customer', {
            method: 'POST',
            body: {
                email: input.email,
                first_name: input.firstName,
                last_name: input.lastName,
                phone: input.phone,
            },
        });
    }
    createDedicatedAccount(customerCode) {
        return this.request('/dedicated_account', {
            method: 'POST',
            body: { customer: customerCode, preferred_bank: 'test-bank' },
        });
    }
    fetchCustomer(customerCode) {
        return this.request(`/customer/${encodeURIComponent(customerCode)}`);
    }
    fetchCustomerByEmail(email) {
        return this.request(`/customer/${encodeURIComponent(email)}`);
    }
    verifyTransaction(reference) {
        return this.request(`/transaction/verify/${encodeURIComponent(reference)}`);
    }
    createTransferRecipient(input) {
        return this.request('/transferrecipient', {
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
    initiateTransfer(input) {
        if (input.amountMinor <= BigInt(0) || input.amountMinor > BigInt(Number.MAX_SAFE_INTEGER))
            throw new UnprocessableEntityException('Transfer amount must be a positive safe integer in minor units');
        if (!/^[a-z0-9_-]{16,50}$/.test(input.reference))
            throw new UnprocessableEntityException('Transfer reference must be 16 to 50 lowercase letters, numbers, underscores, or hyphens');
        return this.request('/transfer', {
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
    verifyTransfer(reference) {
        return this.request(`/transfer/verify/${encodeURIComponent(reference)}`);
    }
};
PaystackClient = __decorate([
    Injectable()
], PaystackClient);
export { PaystackClient };
export class PaystackHttpError extends Error {
    statusCode;
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
        this.name = 'PaystackHttpError';
    }
}
//# sourceMappingURL=paystack.client.js.map