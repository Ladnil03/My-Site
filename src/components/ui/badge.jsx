import * as React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 font-mono text-[0.65rem] font-bold uppercase tracking-wider px-2.5 py-0.5 border-2 border-black transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-[var(--yellow)] text-black shadow-[2px_2px_0_#000]',
        yellow: 'bg-[var(--yellow)] text-black shadow-[2px_2px_0_#000]',
        coral: 'bg-[var(--coral)] text-white shadow-[2px_2px_0_#000]',
        sky: 'bg-[var(--sky-blue)] text-black shadow-[2px_2px_0_#000]',
        outline: 'bg-[var(--background)] text-black',
        subtle: 'bg-[rgba(0,0,0,0.05)] text-black border-black',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export function Badge({ className, variant, ...props }) {
  return (
    <div
      className={cn(badgeVariants({ variant }), className)}
      style={{ borderRadius: 0 }}
      {...props}
    />
  );
}
