import type { ComponentProps } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const buttonVariants = cva('inline-flex cursor-pointer items-center justify-center rounded-lg', {
  variants: {
    variant: {
      primary:
        'min-h-[46px] border-0 bg-accent px-[18px] font-bold text-white disabled:cursor-wait disabled:opacity-65',
      secondary:
        'min-h-[38px] rounded-[7px] border border-border bg-transparent px-3 text-foreground',
    },
  },
  defaultVariants: {
    variant: 'primary',
  },
});

/** A small Tailwind button primitive following the project's shadcn-style component pattern. */
export function Button({
  className,
  variant = 'primary',
  ...props
}: ComponentProps<'button'> & VariantProps<typeof buttonVariants>) {
  return (
    <button data-slot="button" className={cn(buttonVariants({ variant }), className)} {...props} />
  );
}
