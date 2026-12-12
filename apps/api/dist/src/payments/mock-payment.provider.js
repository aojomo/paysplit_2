var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
let MockPaymentProvider = class MockPaymentProvider {
    name = 'MOCK';
    async provisionCollectionAccount(_input) {
        return { account: null };
    }
    async verifyTransaction(_reference) {
        throw new Error('Mock salary payments are generated through the authenticated demo flow');
    }
    async createTransferRecipient(_input) {
        return { recipient_code: `mock_recipient_${randomUUID()}` };
    }
    async initiateTransfer(input) {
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
    async verifyTransfer(reference) {
        return {
            id: 1,
            reference,
            status: 'pending',
            amount: 0,
            currency: 'NGN',
            domain: 'test',
        };
    }
    async simulateTransferOutcome(input, status) {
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
    createSimulatedSalaryPayment(amountMinor) {
        const id = randomUUID();
        return {
            providerPaymentId: `mock-payment-${id}`,
            reference: `mock-salary-${id}`,
            providerEventId: `mock-event-${id}`,
            confirmedAt: new Date(),
            amountMinor,
            currency: 'NGN',
        };
    }
};
MockPaymentProvider = __decorate([
    Injectable()
], MockPaymentProvider);
export { MockPaymentProvider };
//# sourceMappingURL=mock-payment.provider.js.map