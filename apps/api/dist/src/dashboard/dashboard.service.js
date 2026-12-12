var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { PaymentKind } from '../../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
const MONTH_COUNT = 6;
let DashboardService = class DashboardService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async summary(userId) {
        const now = new Date();
        const currentMonth = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
        const from = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - MONTH_COUNT + 1, 1));
        const receipts = await this.prisma.salaryReceipt.findMany({
            where: {
                userId,
                confirmedAt: { gte: from },
                payment: { kind: PaymentKind.SALARY_PAY_IN, status: 'CONFIRMED' },
            },
            select: { amountMinor: true, currency: true, confirmedAt: true },
            orderBy: { confirmedAt: 'desc' },
        });
        const currencies = new Map();
        for (const receipt of receipts) {
            let aggregate = currencies.get(receipt.currency);
            if (!aggregate) {
                aggregate = { totalMinor: 0n, months: Array(MONTH_COUNT).fill(0n), count: 0 };
                currencies.set(receipt.currency, aggregate);
            }
            const monthIndex = (currentMonth.getUTCFullYear() - receipt.confirmedAt.getUTCFullYear()) * 12 +
                currentMonth.getUTCMonth() -
                receipt.confirmedAt.getUTCMonth();
            if (monthIndex >= 0 && monthIndex < MONTH_COUNT) {
                aggregate.totalMinor += receipt.amountMinor;
                aggregate.months[MONTH_COUNT - 1 - monthIndex] += receipt.amountMinor;
                aggregate.count += 1;
            }
        }
        return {
            from: from.toISOString(),
            through: now.toISOString(),
            currencies: [...currencies].map(([currency, aggregate]) => ({
                currency,
                totalReceivedMinor: aggregate.totalMinor.toString(),
                receiptCount: aggregate.count,
                months: aggregate.months.map((amountMinor, index) => ({
                    month: new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth() + index, 1))
                        .toISOString()
                        .slice(0, 10),
                    receivedMinor: amountMinor.toString(),
                })),
            })),
            latestConfirmedAt: receipts[0]?.confirmedAt.toISOString() ?? null,
        };
    }
};
DashboardService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], DashboardService);
export { DashboardService };
//# sourceMappingURL=dashboard.service.js.map