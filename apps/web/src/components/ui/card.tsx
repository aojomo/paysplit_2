import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export function Card({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <section
      data-slot="card"
      className={cn(
        'rounded-xl border border-border bg-surface p-6 shadow-[0_12px_40px_#17211d0a] sm:p-8 [&_h1]:my-2 [&_h1]:max-w-none [&_h1]:text-[2.3rem] [&_form]:mt-6 [&_form]:grid [&_form]:gap-[9px] [&_label]:mt-2 [&_label]:text-[.93rem] [&_label]:font-semibold',
        className,
      )}
      {...props}
    />
  );
}
