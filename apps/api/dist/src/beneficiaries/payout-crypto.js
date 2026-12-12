import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';
import { ServiceUnavailableException } from '@nestjs/common';
function keyBytes() {
    const key = process.env.PAYOUT_ENCRYPTION_KEY;
    const bytes = key ? Buffer.from(key, 'base64') : Buffer.alloc(0);
    if (bytes.length !== 32)
        throw new ServiceUnavailableException('Payout encryption is not configured with a 32-byte key');
    return bytes;
}
export function encryptPayoutAccount(accountNumber) {
    const iv = randomBytes(12);
    const cipher = createCipheriv('aes-256-gcm', keyBytes(), iv);
    const encrypted = Buffer.concat([cipher.update(accountNumber, 'utf8'), cipher.final()]);
    return [
        'v1',
        iv.toString('base64url'),
        cipher.getAuthTag().toString('base64url'),
        encrypted.toString('base64url'),
    ].join('.');
}
export function decryptPayoutAccount(value) {
    const [version, iv, tag, data] = value.split('.');
    if (version !== 'v1' || !iv || !tag || !data)
        throw new Error('Unsupported payout ciphertext');
    const decipher = createDecipheriv('aes-256-gcm', keyBytes(), Buffer.from(iv, 'base64url'));
    decipher.setAuthTag(Buffer.from(tag, 'base64url'));
    return Buffer.concat([
        decipher.update(Buffer.from(data, 'base64url')),
        decipher.final(),
    ]).toString('utf8');
}
//# sourceMappingURL=payout-crypto.js.map