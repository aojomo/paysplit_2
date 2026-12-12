import { Check, Fingerprint, ScanFace, UserRound } from 'lucide-react';

const steps = [
  { title: 'Profile Basics', Icon: UserRound },
  { title: 'Identity Verification', Icon: Fingerprint },
  { title: 'Biometrics Liveness', Icon: ScanFace },
];

export function KycProgressRail({
  activeStep,
  approved,
}: {
  activeStep: number;
  approved: boolean;
}) {
  return (
    <aside className="flex h-full flex-col items-center rounded-[12px] bg-[#eef8ff] px-4 py-7 text-center sm:px-5">
      <div className="mb-7 grid size-[72px] place-items-center rounded-[12px] bg-white text-[#617080] shadow-[0_3px_14px_#14202a10]">
        <UserRound aria-hidden="true" className="size-9" strokeWidth={1.4} />
      </div>
      <ol className="grid gap-4">
        {steps.map(({ title, Icon }, index) => {
          const current = activeStep === index && !approved;
          const complete = approved || activeStep > index;
          return (
            <li className="grid justify-items-center gap-1.5" key={title}>
              <span
                aria-hidden="true"
                className={`grid size-5 place-items-center rounded-full ${
                  current
                    ? 'bg-[#31a8f3] text-white'
                    : complete
                      ? 'bg-[#111820] text-white'
                      : 'border border-[#bfc9d1] text-[#b5bec6]'
                }`}
              >
                {complete ? (
                  <Check className="size-3.5" strokeWidth={3} />
                ) : (
                  <Icon className="size-3" strokeWidth={2} />
                )}
              </span>
              <span
                className={`text-[14px] ${current ? 'font-medium text-[#168fd4]' : complete ? 'text-[#596674]' : 'text-[#a3adb7]'}`}
              >
                {title}
              </span>
            </li>
          );
        })}
      </ol>
      <p className="mt-8 max-w-[240px] text-[13px] leading-5 text-[#26313b]">
        We will use this number for verification and messages about your account.
      </p>
    </aside>
  );
}
