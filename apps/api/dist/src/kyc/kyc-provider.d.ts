import type { KycStatus } from '../../generated/prisma/enums.js';
export declare const KYC_PROVIDER: unique symbol;
export type KycWidgetConfig = {
    appId: string;
    publicKey: string;
    widgetId: string;
};
export type ProviderOutcome = {
    status: KycStatus;
    identityType?: string;
    failureCode?: string;
};
export type ProviderWebhook = {
    referenceId: string;
    outcome: ProviderOutcome;
};
export interface KycProvider {
    readonly name: string;
    widgetConfig(): KycWidgetConfig | null;
    verify(referenceId: string): Promise<ProviderOutcome>;
    verifyWebhook(rawBody: Buffer, signature: string | undefined): ProviderWebhook;
}
