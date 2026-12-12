import { createHmac } from 'node:crypto';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { KycStatus } from '../../generated/prisma/enums.js';
import { DojahKycProvider } from './dojah-kyc.provider.js';

describe('DojahKycProvider', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('requires complete sandbox config before exposing a widget', () => {
    const provider = new DojahKycProvider();
    vi.stubEnv('DOJAH_MODE', 'test');
    expect(provider.widgetConfig()).toBeNull();
    vi.stubEnv('DOJAH_APP_ID', 'app-public');
    vi.stubEnv('DOJAH_PUBLIC_KEY', 'public-key');
    vi.stubEnv('DOJAH_WIDGET_ID', 'widget-id');
    vi.stubEnv('DOJAH_SECRET_KEY', 'secret-key');
    vi.stubEnv('DOJAH_WEBHOOK_SECRET', 'webhook-secret');
    vi.stubEnv('DOJAH_REQUIRED_STEPS', 'user_data,id');
    expect(provider.widgetConfig()).toEqual({
      appId: 'app-public',
      publicKey: 'public-key',
      widgetId: 'widget-id',
    });
  });

  it('approves only completed results with every configured check passing', async () => {
    vi.stubEnv('DOJAH_MODE', 'test');
    vi.stubEnv('DOJAH_SECRET_KEY', 'server-secret');
    vi.stubEnv('DOJAH_APP_ID', 'app-id');
    vi.stubEnv('DOJAH_REQUIRED_STEPS', 'user_data,id');
    const fetch = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          reference_id: 'opaque-reference-123',
          status: true,
          verification_status: 'Completed',
          id_type: 'NIN',
          data: {
            user_data: { status: true },
            id: { status: true },
            selfie: { status: false },
          },
        }),
        { status: 200 },
      ),
    );
    vi.stubGlobal('fetch', fetch);
    const outcome = await new DojahKycProvider().verify('opaque-reference-123');
    expect(outcome).toEqual({
      status: KycStatus.APPROVED,
      identityType: 'NIN',
    });
    expect(String(fetch.mock.calls[0][0])).toBe(
      'https://sandbox.dojah.io/api/v1/kyc/verification?reference_id=opaque-reference-123',
    );
    expect(fetch.mock.calls[0][1]?.headers).toEqual({
      Authorization: 'server-secret',
      AppId: 'app-id',
    });
  });

  it('keeps a completed session in review when required checks are absent', async () => {
    vi.stubEnv('DOJAH_MODE', 'test');
    vi.stubEnv('DOJAH_SECRET_KEY', 'server-secret');
    vi.stubEnv('DOJAH_APP_ID', 'app-id');
    vi.stubEnv('DOJAH_REQUIRED_STEPS', 'user_data,id');
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            reference_id: 'opaque-reference-123',
            status: true,
            verification_status: 'Completed',
            data: { user_data: { status: true } },
          }),
          { status: 200 },
        ),
      ),
    );
    expect((await new DojahKycProvider().verify('opaque-reference-123')).status).toBe(
      KycStatus.REVIEW,
    );
  });

  it('maps failed, pending and ongoing provider states without granting approval', async () => {
    vi.stubEnv('DOJAH_MODE', 'test');
    vi.stubEnv('DOJAH_SECRET_KEY', 'server-secret');
    vi.stubEnv('DOJAH_APP_ID', 'app-id');
    for (const [providerStatus, expected] of [
      ['Pending', KycStatus.PENDING],
      ['Ongoing', KycStatus.IN_PROGRESS],
      ['Failed', KycStatus.FAILED],
    ] as const) {
      vi.stubGlobal(
        'fetch',
        vi.fn().mockResolvedValue(
          new Response(
            JSON.stringify({
              reference_id: 'opaque-reference-123',
              status: false,
              verification_status: providerStatus,
            }),
            { status: 200 },
          ),
        ),
      );
      expect((await new DojahKycProvider().verify('opaque-reference-123')).status).toBe(expected);
    }
  });

  it('verifies the exact raw webhook bytes with Dojah HMAC SHA256', () => {
    vi.stubEnv('DOJAH_MODE', 'test');
    vi.stubEnv('DOJAH_WEBHOOK_SECRET', 'webhook-secret');
    vi.stubEnv('DOJAH_REQUIRED_STEPS', 'user_data,id');
    const raw = Buffer.from(
      '{"reference_id":"opaque-reference-123","status":true,"verification_status":"Completed","data":{"user_data":{"status":true},"id":{"status":true}}}',
    );
    const signature = createHmac('sha256', 'webhook-secret').update(raw).digest('hex');
    const provider = new DojahKycProvider();
    expect(provider.verifyWebhook(raw, signature).outcome.status).toBe(KycStatus.APPROVED);
    expect(() => provider.verifyWebhook(Buffer.from(raw.toString() + ' '), signature)).toThrow();
  });
});
