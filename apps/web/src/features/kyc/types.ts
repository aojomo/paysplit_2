export type WidgetConfig = { appId: string; publicKey: string; widgetId: string };
export type KycStatus = {
  id: string | null;
  status: string;
  identityType?: string | null;
  failureCode?: string | null;
  providerConfigured: boolean;
};
export type KycSubmission = {
  id: string;
  status: string;
  providerReference: string;
  widget: WidgetConfig;
};
