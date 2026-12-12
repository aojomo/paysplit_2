'use client';

import { useState } from 'react';
import Script from 'next/script';

import { Button } from '@/components/ui/button';
import type { KycSubmission } from '../types';

type ConnectOptions = {
  app_id: string;
  p_key: string;
  type: 'custom';
  config: { widget_id: string };
  reference_id: string;
  metadata: { verification_id: string };
  onSuccess: () => void;
  onError: () => void;
  onClose: () => void;
};
type ConnectInstance = { setup(): void; open(): void };
declare global {
  interface Window {
    Connect?: new (options: ConnectOptions) => ConnectInstance;
  }
}

/** Loads Dojah's hosted capture widget; callbacks never set verification status locally. */
export function DojahVerification({
  submission,
  buttonLabel = 'Open verification',
  onSuccess,
  onMessage,
}: {
  submission: KycSubmission;
  buttonLabel?: string;
  onSuccess: () => void;
  onMessage: (message: string) => void;
}) {
  const [ready, setReady] = useState(false);
  const openWidget = () => {
    if (!ready || !window.Connect) return;
    const connect = new window.Connect({
      app_id: submission.widget.appId,
      p_key: submission.widget.publicKey,
      type: 'custom',
      config: { widget_id: submission.widget.widgetId },
      reference_id: submission.providerReference,
      metadata: { verification_id: submission.id },
      onSuccess: () => {
        onMessage('Dojah finished its hosted flow. Confirming the result with the server…');
        onSuccess();
      },
      onError: () =>
        onMessage('Dojah could not complete the flow. Your identity status has not changed.'),
      onClose: () =>
        onMessage(
          'The hosted flow closed. Your status changes only after PaySplit receives a verified provider result.',
        ),
    });
    connect.setup();
    connect.open();
  };
  return (
    <>
      <Button disabled={!ready} onClick={openWidget}>
        {ready ? buttonLabel : 'Loading secure verification…'}
      </Button>
      <Script
        src="https://widget.dojah.io/widget.js"
        strategy="afterInteractive"
        onReady={() => setReady(true)}
        onError={() =>
          onMessage('Dojah’s hosted widget could not load. No verification status has changed.')
        }
      />
    </>
  );
}
