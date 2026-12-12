var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { KycStatus, PaymentKind, PaymentStatus, UserRole } from '../../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
const PAGE_SIZE_MAX = 100;
const VERIFIED_STATUSES = [KycStatus.APPROVED];
const PENDING_STATUSES = [KycStatus.PENDING, KycStatus.REVIEW, KycStatus.IN_PROGRESS];
let AdminService = class AdminService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async overview() {
        const [totalUsers, verifiedUsers, pendingVerifications, recentUsers, receipts, salaryPaid] = await Promise.all([
            this.prisma.user.count({ where: { role: UserRole.CUSTOMER } }),
            this.prisma.user.count({ where: { role: UserRole.CUSTOMER, verifications: { some: { status: { in: VERIFIED_STATUSES } } } } }),
            this.prisma.user.count({ where: { role: UserRole.CUSTOMER, verifications: { some: { status: { in: PENDING_STATUSES } } } } }),
            this.prisma.user.findMany({
                where: { role: UserRole.CUSTOMER },
                take: 7,
                orderBy: { createdAt: 'desc' },
                select: {
                    id: true, email: true, createdAt: true,
                    profile: { select: { firstName: true, lastName: true, country: true } },
                    verifications: { orderBy: { updatedAt: 'desc' }, take: 1, select: { status: true } },
                },
            }),
            this.prisma.salaryReceipt.findMany({
                where: { user: { is: { role: UserRole.CUSTOMER } }, payment: { is: { kind: PaymentKind.SALARY_PAY_IN, status: PaymentStatus.CONFIRMED } } },
                take: 7,
                orderBy: { confirmedAt: 'desc' },
                select: {
                    id: true, amountMinor: true, currency: true, confirmedAt: true,
                    user: { select: { email: true, profile: { select: { firstName: true, lastName: true } } } },
                    payment: { select: { id: true, providerPaymentId: true } },
                },
            }),
            this.prisma.salaryReceipt.aggregate({
                where: { currency: 'NGN', user: { is: { role: UserRole.CUSTOMER } }, payment: { is: { kind: PaymentKind.SALARY_PAY_IN, status: PaymentStatus.CONFIRMED } } },
                _sum: { amountMinor: true },
            }),
        ]);
        return {
            metrics: {
                totalUsers,
                verifiedUsers,
                pendingVerifications,
                salaryPaidMinor: salaryPaid._sum.amountMinor?.toString() ?? '0',
                salaryPaidCurrency: 'NGN',
            },
            recentUsers: recentUsers.map((user) => ({
                id: user.id, email: user.email,
                name: this.name(user.profile?.firstName, user.profile?.lastName),
                country: user.profile?.country ?? null, joinedAt: user.createdAt,
                kycStatus: user.verifications[0]?.status ?? KycStatus.NOT_STARTED,
            })),
            recentSalaryReceipts: receipts.map((receipt) => ({
                id: receipt.id, reference: receipt.payment.providerPaymentId ?? receipt.payment.id,
                userEmail: receipt.user.email,
                userName: this.name(receipt.user.profile?.firstName, receipt.user.profile?.lastName),
                amountMinor: receipt.amountMinor.toString(), currency: receipt.currency,
                status: PaymentStatus.CONFIRMED, confirmedAt: receipt.confirmedAt,
            })),
        };
    }
    async users(query) {
        const page = this.positiveInt(query.page, 1);
        const limit = Math.min(this.positiveInt(query.limit, 20), PAGE_SIZE_MAX);
        const search = query.search?.trim().slice(0, 100);
        const filter = query.status?.toLowerCase();
        const baseWhere = {
            role: UserRole.CUSTOMER,
            ...(search ? { OR: [
                    { email: { contains: search, mode: 'insensitive' } },
                    { profile: { is: { OR: [
                                    { firstName: { contains: search, mode: 'insensitive' } },
                                    { lastName: { contains: search, mode: 'insensitive' } },
                                ] } } },
                ] } : {}),
        };
        const where = {
            ...baseWhere,
            ...(filter === 'verified' ? { verifications: { some: { status: { in: VERIFIED_STATUSES } } } } : {}),
            ...(filter === 'unverified' ? { verifications: { none: { status: { in: VERIFIED_STATUSES } } } } : {}),
        };
        const [total, verifiedTotal, pendingTotal, rows] = await Promise.all([
            this.prisma.user.count({ where }),
            this.prisma.user.count({ where: { ...baseWhere, verifications: { some: { status: { in: VERIFIED_STATUSES } } } } }),
            this.prisma.user.count({ where: { ...baseWhere, verifications: { some: { status: { in: PENDING_STATUSES } } } } }),
            this.prisma.user.findMany({
                where, skip: (page - 1) * limit, take: limit, orderBy: { createdAt: 'desc' },
                select: {
                    id: true, email: true, createdAt: true,
                    profile: { select: { firstName: true, lastName: true, country: true } },
                    verifications: { orderBy: { updatedAt: 'desc' }, take: 1, select: { status: true } },
                    collectionAccount: { select: { bankName: true, accountNumberLast4: true, status: true } },
                    salaryReceipts: {
                        where: { payment: { is: { kind: PaymentKind.SALARY_PAY_IN, status: PaymentStatus.CONFIRMED } } },
                        orderBy: { confirmedAt: 'desc' }, take: 1,
                        select: { amountMinor: true, currency: true, confirmedAt: true },
                    },
                    _count: { select: { salaryReceipts: true } },
                },
            }),
        ]);
        const userIds = rows.map((row) => row.id);
        const paidTotals = userIds.length ? await this.prisma.salaryReceipt.groupBy({
            by: ['userId', 'currency'],
            where: { userId: { in: userIds }, payment: { is: { kind: PaymentKind.SALARY_PAY_IN, status: PaymentStatus.CONFIRMED } } },
            _sum: { amountMinor: true },
        }) : [];
        const totalsByUser = new Map();
        for (const row of paidTotals) {
            const totals = totalsByUser.get(row.userId) ?? [];
            totals.push({ currency: row.currency, amountMinor: row._sum.amountMinor?.toString() ?? '0' });
            totalsByUser.set(row.userId, totals);
        }
        return {
            items: rows.map((user) => {
                const latest = user.salaryReceipts[0];
                return {
                    id: user.id, email: user.email,
                    name: this.name(user.profile?.firstName, user.profile?.lastName),
                    country: user.profile?.country ?? null, joinedAt: user.createdAt,
                    kycStatus: user.verifications[0]?.status ?? KycStatus.NOT_STARTED,
                    salaryAccount: user.collectionAccount ? {
                        bankName: user.collectionAccount.bankName,
                        accountLast4: user.collectionAccount.accountNumberLast4,
                        status: user.collectionAccount.status,
                    } : null,
                    lastSalary: latest ? {
                        amountMinor: latest.amountMinor.toString(), currency: latest.currency,
                        receivedAt: latest.confirmedAt,
                    } : null,
                    totalPaid: totalsByUser.get(user.id) ?? [],
                    salaryReceiptCount: user._count.salaryReceipts,
                };
            }),
            page, limit, total, verifiedTotal, pendingTotal, hasMore: page * limit < total,
        };
    }
    async user(id) {
        const user = await this.prisma.user.findUnique({
            where: { id, role: UserRole.CUSTOMER },
            select: {
                id: true, email: true, createdAt: true,
                profile: { select: { firstName: true, lastName: true, phone: true, country: true } },
                collectionAccount: { select: { bankName: true, accountName: true, accountNumberLast4: true, currency: true, status: true } },
                verifications: { orderBy: { updatedAt: 'desc' }, select: { id: true, provider: true, status: true, identityType: true, failureCode: true, startedAt: true, completedAt: true } },
                wallets: { where: { isArchived: false }, select: { id: true, name: true, category: true, targetMinor: true, currency: true, createdAt: true, ledgerAccountId: true } },
                beneficiaries: { where: { isArchived: false }, select: { id: true, name: true, bankName: true, accountNumberLast4: true, category: true, currency: true, createdAt: true, splitRule: { select: { isActive: true } } } },
                splitRules: { orderBy: { createdAt: 'desc' }, select: { id: true, name: true, method: true, fixedMinor: true, percentageBps: true, isActive: true, createdAt: true, wallet: { select: { name: true, category: true } }, beneficiary: { select: { name: true, bankName: true, category: true } } } },
                salaryReceipts: { where: { payment: { is: { kind: PaymentKind.SALARY_PAY_IN, status: PaymentStatus.CONFIRMED } } }, orderBy: { confirmedAt: 'desc' }, take: 1, select: { amountMinor: true, currency: true, confirmedAt: true } },
            },
        });
        if (!user)
            throw new NotFoundException('User not found');
        const accountIds = user.wallets.flatMap((wallet) => wallet.ledgerAccountId ? [wallet.ledgerAccountId] : []);
        const groupedEntries = accountIds.length ? await this.prisma.ledgerEntry.groupBy({
            by: ['ledgerAccountId', 'direction'],
            where: { ledgerAccountId: { in: accountIds } },
            _sum: { amountMinor: true },
        }) : [];
        const walletBalances = new Map();
        for (const entry of groupedEntries) {
            const signed = entry._sum.amountMinor ?? 0n;
            walletBalances.set(entry.ledgerAccountId, (walletBalances.get(entry.ledgerAccountId) ?? 0n) + (entry.direction === 'CREDIT' ? signed : -signed));
        }
        return {
            id: user.id, email: user.email,
            name: this.name(user.profile?.firstName, user.profile?.lastName),
            country: user.profile?.country ?? null, phone: user.profile?.phone ?? null, joinedAt: user.createdAt,
            kyc: user.verifications.map((record) => ({ id: record.id, provider: record.provider, status: record.status, identityType: record.identityType, failureCode: record.failureCode, startedAt: record.startedAt, completedAt: record.completedAt })),
            collectionAccount: user.collectionAccount ? { bankName: user.collectionAccount.bankName, accountName: user.collectionAccount.accountName, accountLast4: user.collectionAccount.accountNumberLast4, currency: user.collectionAccount.currency, status: user.collectionAccount.status } : null,
            latestSalary: user.salaryReceipts[0] ? { amountMinor: user.salaryReceipts[0].amountMinor.toString(), currency: user.salaryReceipts[0].currency, receivedAt: user.salaryReceipts[0].confirmedAt } : null,
            wallets: user.wallets.map((wallet) => ({ id: wallet.id, name: wallet.name, category: wallet.category, balanceMinor: (wallet.ledgerAccountId ? walletBalances.get(wallet.ledgerAccountId) ?? 0n : 0n).toString(), targetMinor: wallet.targetMinor?.toString() ?? null, currency: wallet.currency, createdAt: wallet.createdAt })),
            beneficiaries: user.beneficiaries.map((beneficiary) => ({ id: beneficiary.id, name: beneficiary.name, bankName: beneficiary.bankName, accountLast4: beneficiary.accountNumberLast4, category: beneficiary.category, currency: beneficiary.currency, nextSplit: beneficiary.splitRule?.isActive ? 'On next salary' : null, createdAt: beneficiary.createdAt })),
            splitRules: user.splitRules.map((rule) => ({ id: rule.id, name: rule.name, method: rule.method, fixedMinor: rule.fixedMinor?.toString() ?? null, percentageBps: rule.percentageBps, isActive: rule.isActive, destinationName: rule.wallet?.name ?? rule.beneficiary?.name ?? 'Destination unavailable', destinationCategory: rule.wallet?.category ?? rule.beneficiary?.category ?? null, bankName: rule.beneficiary?.bankName ?? null, createdAt: rule.createdAt })),
            counts: { activeWallets: user.wallets.length, beneficiaries: user.beneficiaries.length, activeSplitRules: user.splitRules.filter((rule) => rule.isActive).length },
        };
    }
    async activity(userId, query) {
        const page = this.positiveInt(query.page, 1);
        const limit = Math.min(this.positiveInt(query.limit, 20), PAGE_SIZE_MAX);
        const tab = query.tab ?? 'transactions';
        const [receipts, allocations, transfers, walletCount, beneficiaryCount] = await Promise.all([
            tab === 'transactions' ? this.prisma.salaryReceipt.findMany({ where: { userId }, orderBy: { confirmedAt: 'desc' }, take: 100, select: { id: true, amountMinor: true, currency: true, confirmedAt: true, payment: { select: { status: true, providerPaymentId: true, id: true } } } }) : Promise.resolve([]),
            tab === 'transactions' || tab === 'wallets' ? this.prisma.splitAllocation.findMany({ where: { execution: { is: { userId } }, ...(tab === 'wallets' ? { destinationType: 'WALLET' } : {}) }, orderBy: { createdAt: 'desc' }, take: 100, select: { id: true, destinationType: true, destinationName: true, allocatedMinor: true, status: true, createdAt: true, execution: { select: { currency: true } }, ledgerTransaction: { select: { reference: true } } } }) : Promise.resolve([]),
            tab === 'transactions' ? this.prisma.transfer.findMany({ where: { splitExecution: { is: { userId } } }, orderBy: { createdAt: 'desc' }, take: 100, select: { id: true, status: true, createdAt: true, payment: { select: { amountMinor: true, currency: true, id: true } }, beneficiary: { select: { name: true } }, providerReference: true } }) : Promise.resolve([]),
            tab === 'wallets' ? this.prisma.wallet.count({ where: { userId, isArchived: false } }) : Promise.resolve(0),
            tab === 'beneficiaries' ? this.prisma.beneficiary.findMany({ where: { userId, isArchived: false }, orderBy: { createdAt: 'desc' }, take: 100, select: { id: true, name: true, bankName: true, accountNumberLast4: true, category: true, splitRule: { select: { isActive: true } } } }) : Promise.resolve([]),
        ]);
        if (!['transactions', 'split', 'wallets', 'beneficiaries', 'profile'].includes(tab))
            throw new NotFoundException('Activity view not found');
        const rows = tab === 'split' ? (await this.user(userId)).splitRules
            : tab === 'beneficiaries' ? beneficiaryCount.map((row) => ({ ...row, accountLast4: row.accountNumberLast4, accountNumberLast4: undefined, nextSplit: row.splitRule?.isActive ? 'On next salary' : null }))
                : tab === 'profile' ? (await this.user(userId)).kyc
                    : [
                        ...receipts.map((row) => ({ id: row.id, type: 'Salary', reference: row.payment.providerPaymentId ?? row.payment.id, destination: 'Salary received', category: 'Salary', amountMinor: row.amountMinor.toString(), currency: row.currency, status: row.payment.status, createdAt: row.confirmedAt, direction: 'in' })),
                        ...allocations.map((row) => ({ id: row.id, type: row.destinationType === 'WALLET' ? 'Wallet' : 'Beneficiary', reference: row.ledgerTransaction?.reference ?? row.id, destination: row.destinationName, category: row.destinationType, amountMinor: row.allocatedMinor.toString(), currency: row.execution.currency, status: row.status, createdAt: row.createdAt, direction: 'out' })),
                        ...transfers.map((row) => ({ id: row.id, type: 'Transfer', reference: row.providerReference ?? row.payment.id, destination: row.beneficiary.name, category: 'Beneficiary', amountMinor: row.payment.amountMinor.toString(), currency: row.payment.currency, status: row.status, createdAt: row.createdAt, direction: 'out' })),
                    ].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        const start = (page - 1) * limit;
        return { items: rows.slice(start, start + limit), page, limit, total: rows.length, hasMore: page * limit < rows.length, walletCount };
    }
    positiveInt(value, fallback) {
        if (!value)
            return fallback;
        const parsed = Number(value);
        return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : fallback;
    }
    name(firstName, lastName) {
        return [firstName, lastName].filter(Boolean).join(' ') || null;
    }
};
AdminService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], AdminService);
export { AdminService };
//# sourceMappingURL=admin.service.js.map