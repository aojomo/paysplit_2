import { createHmac, timingSafeEqual } from 'node:crypto';

function equalHex(expected: Buffer, candidate: string) {
  if (!/^[0-9a-f]{128}$/i.test(candidate)) return false;
  const actual = Buffer.from(candidate, 'hex');
  return actual.length === expected.length && timingSafeEqual(expected, actual);
}

export function verifyPaystackSignature(
  rawBody: Buffer,
  headers: { modern?: string; legacy?: string },
  secrets: { webhookSecret?: string; secretKey?: string },
  nowSeconds = Math.floor(Date.now() / 1000),
) {
  if (!Buffer.isBuffer(rawBody)) return false;
  if (headers.modern && secrets.webhookSecret) {
    let timestamp: number | undefined;
    const candidates: Array<{ kid: string; signature: string }> = [];
    for (const part of headers.modern.split(',')) {
      const split = part.indexOf('=');
      if (split < 0) continue;
      const key = part.slice(0, split).trim();
      const value = part.slice(split + 1).trim();
      if (key === 't') {
        if (timestamp !== undefined || !/^[0-9]+$/.test(value)) return false;
        timestamp = Number(value);
      } else if (key === 'v1') {
        const colon = value.indexOf(':');
        if (colon > 0)
          candidates.push({
            kid: value.slice(0, colon),
            signature: value.slice(colon + 1),
          });
      }
    }
    // The timestamp is part of Paystack's signed message and limits replay age.
    if (timestamp === undefined || Math.abs(nowSeconds - timestamp) > 300 || !candidates.length)
      return false;
    // Sign the original bytes; parsing and re-serializing JSON can change the digest.
    const expected = createHmac('sha512', secrets.webhookSecret)
      .update(`${timestamp}.`)
      .update(rawBody)
      .digest();
    return candidates.some(
      (item) => item.kid.startsWith('whk_') && equalHex(expected, item.signature),
    );
  }
  if (headers.legacy && secrets.secretKey) {
    // Legacy signatures are kept for Paystack accounts that have not provided a signing secret.
    const expected = createHmac('sha512', secrets.secretKey).update(rawBody).digest();
    return equalHex(expected, headers.legacy.trim());
  }
  return false;
}
