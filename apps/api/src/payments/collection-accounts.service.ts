import {
  Inject,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
  ConflictException,
} from '@nestjs/common';
import type { Prisma } from '../../generated/prisma/client.js';
import { CollectionAccountStatus, LedgerAccountType } from '../../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { decryptPayoutAccount, encryptPayoutAccount } from '../beneficiaries/payout-crypto.js';
import { PaystackClient, type PaystackDedicatedAccount } from './paystack.client.js';
import { PAYMENT_PROVIDER, type PaymentProvider } from './payment-provider.js';

@Injectable()
export class CollectionAccountsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly paystack: PaystackClient,
    @Inject(PAYMENT_PROVIDER) private readonly provider: PaymentProvider,
  ) {}

  async get(userId: string) {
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
    if (!item) return null;
    return {
      id: item.id,
      status: item.status,
      accountName: item.accountName,
      accountNumber:
        item.status === CollectionAccountStatus.ACTIVE && item.accountNumberCiphertext
          ? decryptPayoutAccount(item.accountNumberCiphertext)
          : null,
      accountNumberMasked: item.accountNumberLast4 ? `•••• ${item.accountNumberLast4}` : null,
      bankName: item.bankName,
      currency: item.currency,
      provider: item.provider,
    };
  }

  async provision(userId: string, input: { firstName: string; lastName: string; phone: string }) {
    const providerName = this.provider.name;
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, profile: true, collectionAccount: true },
    });
    if (!user) throw new NotFoundException('User not found');
    if (user.collectionAccount && user.collectionAccount.provider !== providerName) {
      if (user.collectionAccount.status !== CollectionAccountStatus.FAILED)
        throw new ConflictException('Collection account belongs to a different payment provider');
    }
    if (user.collectionAccount?.status === CollectionAccountStatus.ACTIVE) return this.get(userId);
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
      // Serialize provisioning requests per user before the external Paystack calls begin.
      await tx.$queryRaw<
        Array<{ id: string }>
      >`SELECT "id" FROM "User" WHERE "id" = ${userId} FOR UPDATE`;
      const existing = await tx.collectionAccount.findUnique({ where: { userId } });
      if (
        existing &&
        (existing.status === CollectionAccountStatus.ACTIVE ||
          existing.status === CollectionAccountStatus.PENDING)
      ) {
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
      // A pending provider result is reconciled with a read; it is never created a second time.
      if (account.providerCustomerCode) {
        const customer = await this.paystack.fetchCustomer(account.providerCustomerCode);
        const dva = customer.dedicated_account;
        if (dva?.assigned && dva.active && dva.account_number) await this.activate(account.id, dva);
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
      if (providerName === 'MOCK') await this.activateDemo(account.id);
      else if (result.account) await this.activate(account.id, result.account);
      return this.get(userId);
    } catch (error) {
      if (error instanceof ServiceUnavailableException) throw error;
      await this.prisma.collectionAccount
        .update({
          where: { id: account.id },
          data: { status: CollectionAccountStatus.FAILED },
        })
        .catch(() => undefined);
      throw error;
    }
  }

  async applyAssignmentEvent(customerCode: string, success: boolean) {
    const account = await this.prisma.collectionAccount.findFirst({
      where: { provider: 'PAYSTACK', providerCustomerCode: customerCode },
    });
    if (!account) return false;
    if (!success) {
      await this.prisma.collectionAccount.update({
        where: { id: account.id },
        data: { status: CollectionAccountStatus.FAILED },
      });
      return true;
    }
    const customer = await this.paystack.fetchCustomer(customerCode);
    const dva = customer.dedicated_account;
    if (!dva?.assigned || !dva.active || !dva.account_number) return false;
    await this.activate(account.id, dva);
    return true;
  }

  async assignmentData(customerCode: string) {
    const account = await this.prisma.collectionAccount.findFirst({
      where: { provider: 'PAYSTACK', providerCustomerCode: customerCode },
      select: { id: true },
    });
    if (!account) return null;
    const customer = await this.paystack.fetchCustomer(customerCode);
    const dva = customer.dedicated_account;
    if (!dva?.assigned || !dva.active || !dva.account_number)
      return { accountId: account.id, dva: null };
    return { accountId: account.id, dva };
  }

  applyAssignmentInTransaction(
    tx: Prisma.TransactionClient,
    accountId: string,
    dva: PaystackDedicatedAccount | null,
    success: boolean,
  ) {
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

  private async activate(id: string, dva: PaystackDedicatedAccount) {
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

  private async activateDemo(id: string) {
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
}
