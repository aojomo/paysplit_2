import type { HTMLAttributes } from 'react';

/** Keeps one label, control and its validation text visually and semantically together. */
export function FieldGroup({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={className ?? 'grid gap-[7px]'} {...props} />;
}
