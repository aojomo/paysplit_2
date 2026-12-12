import { describe, expect, it } from 'vitest';
import { readPaymentConfiguration } from './payment-provider.js';

describe('payment provider configuration', () => {
  it('defaults to Paystack without requiring demo configuration', () => {
    expect(readPaymentConfiguration({})).toEqual({ provider: 'paystack', demoMode: false });
  });

  it('requires explicit demo mode and a separate database for mock payments', () => {
    expect(() => readPaymentConfiguration({ PAYMENT_PROVIDER: 'mock' })).toThrow(
      'PAYMENT_DEMO_MODE=true',
    );
    expect(() =>
      readPaymentConfiguration({ PAYMENT_PROVIDER: 'mock', PAYMENT_DEMO_MODE: 'true' }),
    ).toThrow('PAYMENT_DEMO_DATABASE_URL');
    expect(() =>
      readPaymentConfiguration({
        PAYMENT_PROVIDER: 'mock',
        PAYMENT_DEMO_MODE: 'true',
        DATABASE_URL: 'postgresql://user:secret@db.example/demo',
        PAYMENT_DEMO_DATABASE_URL: 'postgresql://other:secret@db.example/demo',
      }),
    ).toThrow('separate from DATABASE_URL');
    expect(() =>
      readPaymentConfiguration({
        PAYMENT_PROVIDER: 'mock',
        PAYMENT_DEMO_MODE: 'true',
        DATABASE_URL: 'postgresql://postgres:runtime@db.project123.supabase.co:5432/postgres',
        PAYMENT_DEMO_DATABASE_URL:
          'postgresql://postgres.project123:pooled@aws-0-zone.pooler.supabase.com:6543/postgres',
      }),
    ).toThrow('separate from DATABASE_URL');
  });

  it('rejects unsupported or conflicting modes without revealing configuration values', () => {
    expect(() => readPaymentConfiguration({ PAYMENT_PROVIDER: 'unknown' })).toThrow(
      'PAYMENT_PROVIDER must be either paystack or mock',
    );
    expect(() =>
      readPaymentConfiguration({ PAYMENT_PROVIDER: 'paystack', PAYMENT_DEMO_MODE: 'true' }),
    ).toThrow('requires PAYMENT_PROVIDER=mock');
  });
});
