import { Injectable, ServiceUnavailableException, UnauthorizedException } from '@nestjs/common';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { KycStatus } from '../../generated/prisma/enums.js';
import type {
  KycProvider,
  KycWidgetConfig,
  ProviderOutcome,
  ProviderWebhook,
} from './kyc-provider.js';

type DojahResult = {
  reference_id?: unknown;
  status?: unknown;
  verification_status?: unknown;
  id_type?: unknown;
  data?: Record<string, unknown>;
};

@Injectable()
export class DojahKycProvider implements KycProvider {
  readonly name = 'DOJAH';

  widgetConfig(): KycWidgetConfig | null {
    if (
      process.env.DOJAH_MODE !== 'test' ||
      !process.env.DOJAH_SECRET_KEY ||
      !process.env.DOJAH_WEBHOOK_SECRET ||
      !process.env.DOJAH_REQUIRED_STEPS?.trim()
    )
      return null;
    const appId = process.env.DOJAH_APP_ID;
    const publicKey = process.env.DOJAH_PUBLIC_KEY;
    const widgetId = process.env.DOJAH_WIDGET_ID;
    if (!appId || !publicKey || !widgetId) return null;
    return { appId, publicKey, widgetId };
  }

  async verify(referenceId: string): Promise<ProviderOutcome> {
    const secret = process.env.DOJAH_SECRET_KEY;
    const appId = process.env.DOJAH_APP_ID;
    if (process.env.DOJAH_MODE !== 'test' || !secret || !appId) {
      throw new ServiceUnavailableException('Dojah sandbox verification is not configured');
    }
    let response: Response;
    try {
      const url = new URL('https://sandbox.dojah.io/api/v1/kyc/verification');
      url.searchParams.set('reference_id', referenceId);
      response = await fetch(url, {
        headers: { Authorization: secret, AppId: appId },
        signal: AbortSignal.timeout(15000),
      });
    } catch {
      throw new ServiceUnavailableException('Dojah verification result could not be retrieved');
    }
    const result = (await response.json().catch(() => null)) as DojahResult | null;
    if (!response.ok || !result || result.reference_id !== referenceId) {
      throw new ServiceUnavailableException('Dojah verification result could not be confirmed');
    }
    return this.toOutcome(result);
  }

  verifyWebhook(rawBody: Buffer, signature: string | undefined): ProviderWebhook {
    const secret = process.env.DOJAH_WEBHOOK_SECRET;
    if (process.env.DOJAH_MODE !== 'test' || !secret) {
      throw new ServiceUnavailableException('Dojah sandbox webhook verification is not configured');
    }
    const expected = createHmac('sha256', secret).update(rawBody).digest();
    if (!signature || !/^[0-9a-f]{64}$/i.test(signature))
      throw new UnauthorizedException('Invalid Dojah webhook signature');
    const actual = Buffer.from(signature, 'hex');
    if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) {
      throw new UnauthorizedException('Invalid Dojah webhook signature');
    }
    let event: DojahResult;
    try {
      event = JSON.parse(rawBody.toString('utf8')) as DojahResult;
    } catch {
      throw new UnauthorizedException('Dojah webhook body is invalid');
    }
    if (typeof event.reference_id !== 'string' || event.reference_id.length < 10) {
      throw new UnauthorizedException('Dojah webhook reference is invalid');
    }
    return { referenceId: event.reference_id, outcome: this.toOutcome(event) };
  }

  private toOutcome(result: DojahResult): ProviderOutcome {
    const state =
      typeof result.verification_status === 'string'
        ? result.verification_status.toLowerCase()
        : '';
    const identityType =
      typeof result.id_type === 'string' ? result.id_type.slice(0, 40) : undefined;
    if (state === 'ongoing') return { status: KycStatus.IN_PROGRESS, identityType };
    if (state === 'pending') return { status: KycStatus.PENDING, identityType };
    if (state === 'failed' || state === 'abandoned')
      return {
        status: KycStatus.FAILED,
        identityType,
        failureCode: `DOJAH_${state.toUpperCase()}`,
      };
    if (state !== 'completed')
      return {
        status: KycStatus.REVIEW,
        identityType,
        failureCode: 'DOJAH_UNKNOWN_STATUS',
      };
    // Completion describes the widget flow; approval still requires every configured check to pass.
    if (result.status !== true)
      return {
        status: KycStatus.REJECTED,
        identityType,
        failureCode: 'DOJAH_CHECK_FAILED',
      };

    const required = (process.env.DOJAH_REQUIRED_STEPS ?? '')
      .split(',')
      .map((step) => step.trim())
      .filter(Boolean);
    if (required.length === 0 || !result.data) {
      return {
        status: KycStatus.REVIEW,
        identityType,
        failureCode: 'DOJAH_REQUIRED_CHECKS_NOT_CONFIGURED',
      };
    }
    const checks = required.map((step) => result.data?.[step]);
    if (checks.some((check) => !check || typeof check !== 'object' || !('status' in check))) {
      return {
        status: KycStatus.REVIEW,
        identityType,
        failureCode: 'DOJAH_REQUIRED_CHECK_MISSING',
      };
    }
    if (checks.some((check) => (check as { status: unknown }).status !== true)) {
      return {
        status: KycStatus.REJECTED,
        identityType,
        failureCode: 'DOJAH_REQUIRED_CHECK_FAILED',
      };
    }
    return { status: KycStatus.APPROVED, identityType };
  }
}
