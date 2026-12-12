import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

/** Shared form input styles keep focus and validation affordances consistent. */
export function Input({ className, ...props }: ComponentProps<'input'>) {
  return (
    <input
      data-slot="input"
      className={cn(
        'min-h-11 w-full rounded-[7px] border border-input bg-surface px-3 py-[10px] text-foreground focus:border-accent focus:outline-[3px] focus:outline-ring',
        className,
      )}
      {...props}
    />
  );
}
