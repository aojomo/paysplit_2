import type { KycProvider, KycWidgetConfig, ProviderOutcome, ProviderWebhook } from './kyc-provider.js';
export declare class DojahKycProvider implements KycProvider {
    readonly name = "DOJAH";
    widgetConfig(): KycWidgetConfig | null;
    verify(referenceId: string): Promise<ProviderOutcome>;
    verifyWebhook(rawBody: Buffer, signature: string | undefined): ProviderWebhook;
    private toOutcome;
}
