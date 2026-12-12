export declare function verifyPaystackSignature(rawBody: Buffer, headers: {
    modern?: string;
    legacy?: string;
}, secrets: {
    webhookSecret?: string;
    secretKey?: string;
}, nowSeconds?: number): boolean;
