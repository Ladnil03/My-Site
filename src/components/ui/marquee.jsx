import { cn } from '../../lib/utils';

export const NeoMarquee = ({
  items = [],
  className,
  bgColor = 'var(--yellow)',
}) => {
  return (
    <div
      className={cn(
        'w-full overflow-hidden border-y-3 border-black py-2.5 select-none relative',
        className
      )}
      style={{
        backgroundColor: bgColor,
        borderTop: '3px solid #000',
        borderBottom: '3px solid #000',
      }}
    >
      <div className="flex w-max animate-marquee space-x-6">
        {[...items, ...items, ...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center space-x-4">
            <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-widest text-black whitespace-nowrap">
              {item}
            </span>
            <span className="w-2 h-2 bg-[var(--coral)] border border-black inline-block rotate-45" />
          </div>
        ))}
      </div>
    </div>
  );
};
