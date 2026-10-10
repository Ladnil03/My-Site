import * as React from 'react';
import { cn } from '../../lib/utils';

export const Dialog = ({ open, onOpenChange, children }) => {
  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={() => onOpenChange && onOpenChange(false)}
      />
      {/* Content wrapper */}
      <div className="relative z-50 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {children}
      </div>
    </div>
  );
};

export const DialogContent = React.forwardRef(
  ({ className, children, onClose, ...props }, ref) => (
    <div
      ref={ref}
      style={{
        border: '3px solid #000',
        boxShadow: '8px 8px 0 #000',
        borderRadius: '2px',
      }}
      className={cn(
        'relative bg-[var(--background)] p-6 sm:p-8 text-[var(--foreground)] w-full',
        className
      )}
      {...props}
    >
      {onClose && (
        <button
          onClick={onClose}
          className="absolute right-4 top-4 w-8 h-8 flex items-center justify-center bg-[var(--yellow)] border-2 border-black font-mono text-xs font-bold hover:bg-[var(--coral)] hover:text-white transition-colors cursor-pointer shadow-[2px_2px_0_#000]"
          aria-label="Close dialog"
        >
          ✕
        </button>
      )}
      {children}
    </div>
  )
);
DialogContent.displayName = 'DialogContent';

export const DialogHeader = ({ className, ...props }) => (
  <div className={cn('flex flex-col space-y-2 mb-4', className)} {...props} />
);

export const DialogTitle = ({ className, ...props }) => (
  <h2
    className={cn(
      'font-display text-2xl sm:text-3xl font-black tracking-tight leading-tight',
      className
    )}
    {...props}
  />
);

export const DialogDescription = ({ className, ...props }) => (
  <p className={cn('font-body text-sm opacity-80 leading-relaxed', className)} {...props} />
);
