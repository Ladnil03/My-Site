import * as React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center font-mono text-xs font-bold uppercase tracking-wider transition-all duration-150 border-2 border-black cursor-pointer select-none disabled:opacity-50 disabled:pointer-events-none active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
  {
    variants: {
      variant: {
        default:
          'bg-[var(--coral)] text-white shadow-[3px_3px_0_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_#000]',
        coral:
          'bg-[var(--coral)] text-white shadow-[3px_3px_0_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_#000]',
        yellow:
          'bg-[var(--yellow)] text-black shadow-[3px_3px_0_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_#000]',
        sky:
          'bg-[var(--sky-blue)] text-black shadow-[3px_3px_0_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_#000]',
        outline:
          'bg-[var(--background)] text-black shadow-[3px_3px_0_#000] hover:bg-[var(--yellow)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_#000]',
        ghost:
          'border-transparent bg-transparent text-black hover:border-black hover:bg-[var(--yellow)] hover:shadow-[2px_2px_0_#000]',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-8 px-3 text-[0.7rem]',
        lg: 'h-12 px-6 text-sm',
        icon: 'h-9 w-9 p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export const Button = React.forwardRef(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        style={{ borderRadius: 0 }}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
