var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Inject, Injectable, NotFoundException, ServiceUnavailableException, ConflictException, } from '@nestjs/common';
import { CollectionAccountStatus, LedgerAccountType } from '../../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { decryptPayoutAccount, encryptPayoutAccount } from '../beneficiaries/payout-crypto.js';
import { PaystackClient } from './paystack.client.js';
import { PAYMENT_PROVIDER } from './payment-provider.js';
let CollectionAccountsService = class CollectionAccountsService {
    prisma;
    paystack;
    provider;
    constructor(prisma, paystack, provider) {
        this.prisma = prisma;
        this.paystack = paystack;
        this.provider = provider;
    }
    async get(userId) {
        const item = await this.prisma.collectionAccount.findUnique({
            where: { userId },
            select: {
                id: true,
                status: true,
                accountName: true,
                accountNumberCiphertext: true,
                accountNumberLast4: true,
                bankName: true,
                currency: true,
                provider: true,
            },
        });
        if (!item)
            return null;
        return {
            id: item.id,
            status: item.status,
            accountName: item.accountName,
            accountNumber: item.status === CollectionAccountStatus.ACTIVE && item.accountNumberCiphertext
                ? decryptPayoutAccount(item.accountNumberCiphertext)
                : null,
            accountNumberMasked: item.accountNumberLast4 ? `•••• ${item.accountNumberLast4}` : null,
            bankName: item.bankName,
            currency: item.currency,
            provider: item.provider,
        };
    }
    async provision(userId, input) {
        const providerName = this.provider.name;
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: { id: true, email: true, profile: true, collectionAccount: true },
        });
        if (!user)
            throw new NotFoundException('User not found');
        if (user.collectionAccount && user.collectionAccount.provider !== providerName) {
            if (user.collectionAccount.status !== CollectionAccountStatus.FAILED)
                throw new ConflictException('Collection account belongs to a different payment provider');
        }
        if (user.collectionAccount?.status === CollectionAccountStatus.ACTIVE)
            return this.get(userId);
        await this.prisma.userProfile.upsert({
            where: { userId },
            create: {
                userId,
                firstName: input.firstName,
                lastName: input.lastName,
                phone: input.phone,
            },
            update: {
                firstName: input.firstName,
                lastName: input.lastName,
                phone: input.phone,
            },
        });
        const reservation = await this.prisma.$transaction(async (tx) => {
            await tx.$queryRaw `SELECT "id" FROM "User" WHERE "id" = ${userId} FOR UPDATE`;
            const existing = await tx.collectionAccount.findUnique({ where: { userId } });
            if (existing &&
                (existing.status === CollectionAccountStatus.ACTIVE ||
                    existing.status === CollectionAccountStatus.PENDING)) {
                return { account: existing, shouldProvision: false };
            }
            const account = existing
                ? await tx.collectionAccount.update({
                    where: { id: existing.id },
                    data: {
                        provider: providerName,
                        currency: 'NGN',
                        status: CollectionAccountStatus.PENDING,
                        isActive: false,
                        accountNumberCiphertext: null,
                        accountNumberLast4: null,
                    },
                })
                : await tx.collectionAccount.create({
                    data: {
                        userId,
                        provider: providerName,
                        currency: 'NGN',
                        status: CollectionAccountStatus.PENDING,
                    },
                });
            let reservedAccount = account;
            if (!reservedAccount.ledgerAccountId) {
                const ledger = await tx.ledgerAccount.create({
                    data: {
                        userId,
                        name: 'Salary collection account',
                        type: LedgerAccountType.COLLECTION,
                        currency: 'NGN',
                    },
                });
                reservedAccount = await tx.collectionAccount.update({
                    where: { id: reservedAccount.id },
                    data: { ledgerAccountId: ledger.id },
                });
            }
            return { account: reservedAccount, shouldProvision: true };
        });
        let account = reservation.account;
        if (!reservation.shouldProvision) {
            if (providerName === 'MOCK' && account.status === CollectionAccountStatus.PENDING) {
                await this.activateDemo(account.id);
                return this.get(userId);
            }
            if (account.providerCustomerCode) {
                const customer = await this.paystack.fetchCustomer(account.providerCustomerCode);
                const dva = customer.dedicated_account;
                if (dva?.assigned && dva.active && dva.account_number)
                    await this.activate(account.id, dva);
            }
            return this.get(userId);
        }
        try {
            const result = await this.provider.provisionCollectionAccount({
                email: user.email,
                firstName: input.firstName,
                lastName: input.lastName,
                phone: input.phone,
                providerCustomerCode: account.providerCustomerCode,
                onCustomerCode: async (providerCustomerCode) => {
                    account = await this.prisma.collectionAccount.update({
                        where: { id: account.id },
                        data: { providerCustomerCode, status: CollectionAccountStatus.PENDING },
                    });
                },
            });
            if (providerName === 'MOCK')
                await this.activateDemo(account.id);
            else if (result.account)
                await this.activate(account.id, result.account);
            return this.get(userId);
        }
        catch (error) {
            if (error instanceof ServiceUnavailableException)
                throw error;
            await this.prisma.collectionAccount
                .update({
                where: { id: account.id },
                data: { status: CollectionAccountStatus.FAILED },
            })
                .catch(() => undefined);
            throw error;
        }
    }
    async applyAssignmentEvent(customerCode, success) {
        const account = await this.prisma.collectionAccount.findFirst({
            where: { provider: 'PAYSTACK', providerCustomerCode: customerCode },
        });
        if (!account)
            return false;
        if (!success) {
            await this.prisma.collectionAccount.update({
                where: { id: account.id },
                data: { status: CollectionAccountStatus.FAILED },
            });
            return true;
        }
        const customer = await this.paystack.fetchCustomer(customerCode);
        const dva = customer.dedicated_account;
        if (!dva?.assigned || !dva.active || !dva.account_number)
            return false;
        await this.activate(account.id, dva);
        return true;
    }
    async assignmentData(customerCode) {
        const account = await this.prisma.collectionAccount.findFirst({
            where: { provider: 'PAYSTACK', providerCustomerCode: customerCode },
            select: { id: true },
        });
        if (!account)
            return null;
        const customer = await this.paystack.fetchCustomer(customerCode);
        const dva = customer.dedicated_account;
        if (!dva?.assigned || !dva.active || !dva.account_number)
            return { accountId: account.id, dva: null };
        return { accountId: account.id, dva };
    }
    applyAssignmentInTransaction(tx, accountId, dva, success) {
        if (!success)
            return tx.collectionAccount.update({
                where: { id: accountId },
                data: { status: CollectionAccountStatus.FAILED },
            });
        if (!dva)
            return tx.collectionAccount.update({
                where: { id: accountId },
                data: { status: CollectionAccountStatus.PENDING },
            });
        if (dva.currency !== 'NGN' || !/^\d{10}$/.test(dva.account_number))
            throw new ServiceUnavailableException('Paystack returned an unsupported test account');
        return tx.collectionAccount.update({
            where: { id: accountId },
            data: {
                status: CollectionAccountStatus.ACTIVE,
                isActive: true,
                providerAccountId: String(dva.id),
                accountName: dva.account_name,
                accountNumberCiphertext: encryptPayoutAccount(dva.account_number),
                accountNumberLast4: dva.account_number.slice(-4),
                bankName: dva.bank?.name ?? 'Test Bank',
                currency: dva.currency,
            },
        });
    }
    async activate(id, dva) {
        if (dva.currency !== 'NGN' || !/^\d{10}$/.test(dva.account_number))
            throw new ServiceUnavailableException('Paystack returned an unsupported test account');
        await this.prisma.collectionAccount.update({
            where: { id },
            data: {
                status: CollectionAccountStatus.ACTIVE,
                isActive: true,
                providerAccountId: String(dva.id),
                accountName: dva.account_name,
                accountNumberCiphertext: encryptPayoutAccount(dva.account_number),
                accountNumberLast4: dva.account_number.slice(-4),
                bankName: dva.bank?.name ?? 'Test Bank',
                currency: dva.currency,
            },
        });
    }
    async activateDemo(id) {
        await this.prisma.collectionAccount.update({
            where: { id },
            data: {
                provider: 'MOCK',
                providerCustomerCode: null,
                providerAccountId: null,
                status: CollectionAccountStatus.ACTIVE,
                isActive: true,
                accountName: 'PaySplit Demo Account',
                accountNumberCiphertext: null,
                accountNumberLast4: null,
                bankName: 'Demo only',
                currency: 'NGN',
            },
        });
    }
};
CollectionAccountsService = __decorate([
    Injectable(),
    __param(2, Inject(PAYMENT_PROVIDER)),
    __metadata("design:paramtypes", [PrismaService,
        PaystackClient, Object])
], CollectionAccountsService);
export { CollectionAccountsService };
//# sourceMappingURL=collection-accounts.service.js.map