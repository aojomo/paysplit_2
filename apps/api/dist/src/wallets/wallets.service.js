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
import { Prisma } from '../../generated/prisma/client.js';
import { LedgerAccountType } from '../../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
let WalletsService = class WalletsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, input) {
        const wallet = await this.prisma.wallet.create({
            data: {
                user: { connect: { id: userId } },
                name: input.name,
                category: input.category,
                description: input.description,
                targetMinor: input.targetMinor ? BigInt(input.targetMinor) : null,
                currency: input.currency,
                ledgerAccount: {
                    create: {
                        user: { connect: { id: userId } },
                        name: 'Wallet ' + input.name,
                        type: LedgerAccountType.WALLET,
                        currency: input.currency,
                    },
                },
            },
            include: { ledgerAccount: true },
        });
        return this.present(wallet, 0n);
    }
    async list(userId) {
        const wallets = await this.prisma.wallet.findMany({
            where: { userId, isArchived: false },
            include: { ledgerAccount: true },
            orderBy: { createdAt: 'desc' },
        });
        const ids = wallets.map((x) => x.ledgerAccountId).filter((x) => !!x);
        const grouped = ids.length
            ? await this.prisma.ledgerEntry.groupBy({
                by: ['ledgerAccountId', 'direction'],
                where: { ledgerAccountId: { in: ids } },
                _sum: { amountMinor: true },
            })
            : [];
        const balances = new Map();
        for (const row of grouped) {
            const amount = row._sum.amountMinor ?? 0n;
            balances.set(row.ledgerAccountId, (balances.get(row.ledgerAccountId) ?? 0n) + (row.direction === 'CREDIT' ? amount : -amount));
        }
        return wallets.map((wallet) => this.present(wallet, balances.get(wallet.ledgerAccountId ?? '') ?? 0n));
    }
    async get(userId, id) {
        const wallet = await this.prisma.wallet.findFirst({
            where: { id, userId, isArchived: false },
            include: { ledgerAccount: true },
        });
        if (!wallet)
            throw new NotFoundException('Wallet not found');
        const grouped = wallet.ledgerAccountId
            ? await this.prisma.ledgerEntry.groupBy({
                by: ['direction'],
                where: { ledgerAccountId: wallet.ledgerAccountId },
                _sum: { amountMinor: true },
            })
            : [];
        const balance = grouped.reduce((sum, row) => sum +
            (row.direction === 'CREDIT' ? (row._sum.amountMinor ?? 0n) : -(row._sum.amountMinor ?? 0n)), 0n);
        return this.present(wallet, balance);
    }
    async activity(userId, id, page = 1, limit = 25) {
        const wallet = await this.prisma.wallet.findFirst({
            where: { id, userId, isArchived: false },
            select: { id: true, ledgerAccountId: true },
        });
        if (!wallet)
            throw new NotFoundException('Wallet not found');
        if (!wallet.ledgerAccountId)
            return { items: [], page, limit, total: 0, hasMore: false };
        const where = { ledgerAccountId: wallet.ledgerAccountId };
        const [entries, total] = await Promise.all([
            this.prisma.ledgerEntry.findMany({
                where,
                include: { transaction: { include: { allocation: true } } },
                orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
                skip: (page - 1) * limit,
                take: limit,
            }),
            this.prisma.ledgerEntry.count({ where }),
        ]);
        return {
            items: entries.map((entry) => ({
                id: entry.id,
                reference: entry.transaction.reference,
                description: entry.transaction.description,
                amountMinor: entry.amountMinor.toString(),
                currency: entry.currency,
                direction: entry.direction,
                status: entry.transaction.allocation?.status ?? null,
                createdAt: entry.createdAt,
            })),
            page,
            limit,
            total,
            hasMore: total > page * limit,
        };
    }
    async update(userId, id, input) {
        const existing = await this.prisma.wallet.findFirst({
            where: { id, userId, isArchived: false },
        });
        if (!existing)
            throw new NotFoundException('Wallet not found');
        try {
            await this.prisma.wallet.update({
                where: { id },
                data: {
                    ...input,
                    targetMinor: input.targetMinor === undefined
                        ? undefined
                        : input.targetMinor === null
                            ? null
                            : BigInt(input.targetMinor),
                },
            });
        }
        catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025')
                throw new NotFoundException('Wallet not found');
            throw error;
        }
        return this.get(userId, id);
    }
    async archive(userId, id) {
        const result = await this.prisma.wallet.updateMany({
            where: { id, userId, isArchived: false },
            data: { isArchived: true },
        });
        if (!result.count)
            throw new NotFoundException('Wallet not found');
        return { id, archived: true };
    }
    present(wallet, balanceMinor) {
        return {
            id: wallet.id,
            name: wallet.name,
            category: wallet.category,
            description: wallet.description,
            targetMinor: wallet.targetMinor?.toString() ?? null,
            balanceMinor: balanceMinor.toString(),
            currency: wallet.currency,
            createdAt: wallet.createdAt,
        };
    }
};
WalletsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], WalletsService);
export { WalletsService };
//# sourceMappingURL=wallets.service.js.map