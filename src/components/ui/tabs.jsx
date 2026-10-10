import * as React from 'react';
import { cn } from '../../lib/utils';

const TabsContext = React.createContext({
  value: '',
  onValueChange: () => {},
});

export const Tabs = ({ value, onValueChange, children, className }) => {
  return (
    <TabsContext.Provider value={{ value, onValueChange }}>
      <div className={cn('w-full', className)}>{children}</div>
    </TabsContext.Provider>
  );
};

export const TabsList = ({ className, children }) => {
  return (
    <div
      className={cn(
        'inline-flex flex-wrap items-center gap-2 p-1.5 bg-[var(--background)] border-2 border-black shadow-[3px_3px_0_#000]',
        className
      )}
      style={{ borderRadius: 0 }}
    >
      {children}
    </div>
  );
};

export const TabsTrigger = ({ value, children, className }) => {
  const context = React.useContext(TabsContext);
  const isSelected = context.value === value;

  return (
    <button
      type="button"
      onClick={() => context.onValueChange(value)}
      className={cn(
        'px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider transition-all duration-150 border-2 cursor-pointer',
        isSelected
          ? 'bg-[var(--yellow)] text-black border-black shadow-[2px_2px_0_#000]'
          : 'bg-transparent text-black border-transparent hover:border-black hover:bg-[rgba(255,210,63,0.3)]',
        className
      )}
      style={{ borderRadius: 0 }}
    >
      {children}
    </button>
  );
};

export const TabsContent = ({ value, children, className }) => {
  const context = React.useContext(TabsContext);
  if (context.value !== value) return null;

  return <div className={cn('mt-4', className)}>{children}</div>;
};
