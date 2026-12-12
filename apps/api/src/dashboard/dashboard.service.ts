import { Injectable } from '@nestjs/common';
import { PaymentKind } from '../../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';

const MONTH_COUNT = 6;

/** Produces small dashboard aggregates from confirmed, persisted salary receipts. */
@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async summary(userId: string) {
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

    const currencies = new Map<string, { totalMinor: bigint; months: bigint[]; count: number }>();
    for (const receipt of receipts) {
      let aggregate = currencies.get(receipt.currency);
      if (!aggregate) {
        aggregate = { totalMinor: 0n, months: Array(MONTH_COUNT).fill(0n) as bigint[], count: 0 };
        currencies.set(receipt.currency, aggregate);
      }
      const monthIndex =
        (currentMonth.getUTCFullYear() - receipt.confirmedAt.getUTCFullYear()) * 12 +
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
}
