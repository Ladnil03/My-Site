import * as React from 'react';
import { cn } from '../../lib/utils';

/**
 * Skiper UI (skiper40 / CssLink Inspired Component Suite)
 * Creative, motion-rich neo-brutalist links & CTAs with micro-interactions
 */

export const SkiperUnderlineLink = ({
  href,
  children,
  className,
  external = false,
  ...props
}) => {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={cn(
        'group relative inline-flex items-center gap-1 font-mono text-xs font-bold uppercase tracking-wider text-black transition-colors',
        className
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <span className="inline-block transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-0.5">
        ↗
      </span>
      {/* Animated underline from skiper40 */}
      <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-[var(--coral)] transition-all duration-300 ease-out group-hover:w-full" />
    </a>
  );
};

export const SkiperMagneticButton = ({
  children,
  onClick,
  className,
  color = 'coral',
  ...props
}) => {
  const bgMap = {
    coral: 'bg-[var(--coral)] text-white hover:bg-[var(--yellow)] hover:text-black',
    yellow: 'bg-[var(--yellow)] text-black hover:bg-[var(--coral)] hover:text-white',
    sky: 'bg-[var(--sky-blue)] text-black hover:bg-[var(--yellow)] hover:text-black',
  };

  return (
    <button
      onClick={onClick}
      style={{ borderRadius: 0 }}
      className={cn(
        'group relative inline-flex items-center gap-2 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider border-2 border-black shadow-[3px_3px_0_#000] cursor-pointer transition-all duration-150 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
        bgMap[color] || bgMap.coral,
        className
      )}
      {...props}
    >
      <span>{children}</span>
      <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
        →
      </span>
    </button>
  );
};

export const SkiperBracketLink = ({
  href,
  children,
  className,
  external = false,
  ...props
}) => {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={cn(
        'group inline-flex items-center font-mono text-xs font-bold tracking-widest text-black uppercase transition-colors hover:text-[var(--coral)]',
        className
      )}
      {...props}
    >
      <span className="opacity-40 transition-transform duration-200 group-hover:-translate-x-1">
        [
      </span>
      <span className="px-1">{children}</span>
      <span className="opacity-40 transition-transform duration-200 group-hover:translate-x-1">
        ]
      </span>
    </a>
  );
};

export const SkiperHighlightPill = ({
  children,
  className,
  color = 'yellow',
}) => {
  const bgMap = {
    yellow: 'bg-[var(--yellow)]',
    coral: 'bg-[var(--coral)] text-white',
    sky: 'bg-[var(--sky-blue)]',
  };

  return (
    <span
      className={cn(
        'relative inline-block px-2.5 py-0.5 font-mono text-[0.68rem] font-bold uppercase tracking-wider border-2 border-black shadow-[2px_2px_0_#000]',
        bgMap[color] || bgMap.yellow,
        className
      )}
      style={{ borderRadius: 0 }}
    >
      {children}
    </span>
  );
};
