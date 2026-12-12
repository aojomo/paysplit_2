import { PrismaService } from '../prisma/prisma.service.js';
export declare class DashboardService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    summary(userId: string): Promise<{
        from: string;
        through: string;
        currencies: {
            currency: string;
            totalReceivedMinor: string;
            receiptCount: number;
            months: {
                month: string;
                receivedMinor: string;
            }[];
        }[];
        latestConfirmedAt: string;
    }>;
}
