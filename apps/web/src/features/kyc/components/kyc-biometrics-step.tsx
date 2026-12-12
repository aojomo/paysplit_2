'use client';

import { Camera } from 'lucide-react';

import { DojahVerification } from './dojah-verification';
import type { KycSubmission } from '../types';

export function KycBiometricsStep({
  submission,
  message,
  error,
  onMessage,
  onProviderSuccess,
}: {
  submission: KycSubmission | null;
  message: string;
  error?: string;
  onMessage: (message: string) => void;
  onProviderSuccess: () => void;
}) {
  return (
    <section className="flex min-h-[340px] flex-col">
      <div>
        <h2 className="text-[22px] font-medium tracking-[-0.02em] text-[#161b20]">
          Biometric Liveness Verification
        </h2>
        <p className="mt-1 text-[14px] leading-5 text-[#667382]">
          Ensure you are in good lighting. Look directly into the camera frame.
        </p>
      </div>

      <div className="mt-6 grid min-h-[190px] flex-1 place-items-center overflow-hidden rounded-[12px] bg-[linear-gradient(135deg,#f0f1f2,#f8fafc_50%,#e9edf0)]">
        <div className="grid size-[124px] place-items-center rounded-full border-2 border-dashed border-[#31a8f3] bg-white/80 text-[#637384]">
          <Camera aria-hidden="true" className="size-12" strokeWidth={1.5} />
        </div>
      </div>
      <p className="mt-2 text-center text-[12px] text-[#3f4a55]">
        Camera capture opens in Dojah’s secure verification flow.
      </p>

      {error && (
        <p className="mt-3 text-[13px] text-danger" role="alert">
          {error}
        </p>
      )}
      {message && (
        <p className="mt-3 text-[13px] leading-5 text-[#526171]" role="status">
          {message}
        </p>
      )}
      <div className="mt-4">
        {submission ? (
          <DojahVerification
            buttonLabel="Take shot"
            onMessage={onMessage}
            onSuccess={onProviderSuccess}
            submission={submission}
          />
        ) : (
          <p className="text-[13px] text-[#667382]" role="status">
            Prepare the secure verification from the previous step to continue.
          </p>
        )}
      </div>
    </section>
  );
}
