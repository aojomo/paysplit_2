import { type AuthenticatedUser } from '../auth/auth.guard.js';
import { DashboardService } from './dashboard.service.js';
export declare class DashboardController {
    private readonly dashboard;
    constructor(dashboard: DashboardService);
    summary(user: AuthenticatedUser): Promise<{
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
