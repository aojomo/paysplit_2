'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';

export function KycApprovedModal({ identityType }: { identityType?: string | null }) {
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const identityLabel = identityType === 'BVN' ? 'Your BVN and liveness check' : 'Your identity';

  return (
    <motion.div
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[300] grid place-items-center overflow-y-auto bg-[#17202a]/45 px-4 py-6 backdrop-blur-[2px]"
      initial={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.2 }}
    >
      <motion.section
        animate={{ opacity: 1, y: 0, scale: 1 }}
        aria-labelledby="kyc-approved-title"
        aria-modal="true"
        className="w-full max-w-[380px] rounded-[16px] bg-white px-5 pb-5 pt-6 text-center shadow-[0_18px_55px_#0003] sm:px-7"
        initial={{ opacity: 0, y: reducedMotion ? 0 : 10, scale: 0.98 }}
        role="dialog"
        transition={{ duration: reducedMotion ? 0 : 0.25, ease: 'easeOut' }}
      >
        <div className="relative mx-auto mb-4 grid size-[96px] place-items-center">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[repeating-conic-gradient(from_0deg,#f4f6f7_0deg_12deg,transparent_12deg_24deg)] opacity-80"
          />
          <div className="relative grid size-[64px] place-items-center rounded-full bg-[linear-gradient(145deg,#17202a,#2faff7)] text-white shadow-[0_8px_20px_#168fd455]">
            <Check aria-hidden="true" className="size-10" strokeWidth={3.5} />
          </div>
        </div>
        <h1 className="text-[20px] font-medium text-[#171c21]" id="kyc-approved-title">
          Identity Approved
        </h1>
        <p className="mx-auto mt-1 max-w-[280px] text-[14px] leading-5 text-[#778391]">
          {identityLabel} has been authenticated by the verification provider.
        </p>
        <Button
          className="mt-5 min-h-[46px] w-full rounded-[8px] bg-[#31a8f3] text-[14px] font-medium text-white hover:bg-[#168fd4]"
          onClick={() => router.replace('/dashboard')}
        >
          Continue to Setup Checklist
        </Button>
      </motion.section>
    </motion.div>
  );
}
