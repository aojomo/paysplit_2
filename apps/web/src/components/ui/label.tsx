import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export function Label({ className, ...props }: ComponentProps<'label'>) {
  return (
    <label
      data-slot="label"
      className={cn('mt-2 text-[.93rem] font-semibold', className)}
      {...props}
    />
  );
}
