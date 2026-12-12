import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { verifyPaystackSignature } from './paystack-signature.js';

describe('verifyPaystackSignature', () => {
  const raw = Buffer.from('{"event":"charge.success","data":{"id":123}}');
  const secret = 'sk_test_unit_fixture';

  it('validates a modern timestamped webhook signature against raw bytes', () => {
    const time = 1_800_000_000;
    const signature = createHmac('sha512', `whsec_fixture`)
      .update(`${time}.`)
      .update(raw)
      .digest('hex');
    expect(
      verifyPaystackSignature(
        raw,
        { modern: `t=${time},v1=whk_fixture:${signature}` },
        { webhookSecret: 'whsec_fixture' },
        time,
      ),
    ).toBe(true);
  });

  it('rejects a modified raw body', () => {
    const time = 1_800_000_000;
    const signature = createHmac('sha512', 'whsec_fixture')
      .update(`${time}.`)
      .update(raw)
      .digest('hex');
    expect(
      verifyPaystackSignature(
        Buffer.from(raw.toString() + ' '),
        { modern: `t=${time},v1=whk_fixture:${signature}` },
        { webhookSecret: 'whsec_fixture' },
        time,
      ),
    ).toBe(false);
  });

  it('rejects stale modern signatures', () => {
    const time = 1_800_000_000;
    const signature = createHmac('sha512', 'whsec_fixture')
      .update(`${time}.`)
      .update(raw)
      .digest('hex');
    expect(
      verifyPaystackSignature(
        raw,
        { modern: `t=${time},v1=whk_fixture:${signature}` },
        { webhookSecret: 'whsec_fixture' },
        time + 301,
      ),
    ).toBe(false);
  });

  it('supports the legacy x-paystack-signature with the test secret key', () => {
    const signature = createHmac('sha512', secret).update(raw).digest('hex');
    expect(verifyPaystackSignature(raw, { legacy: signature }, { secretKey: secret })).toBe(true);
  });

  it('rejects malformed signatures', () =>
    expect(verifyPaystackSignature(raw, { legacy: 'abc' }, { secretKey: secret })).toBe(false));
});
