import { Link } from 'react-router-dom';

export const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-20">
      <div className="max-w-xl w-full text-center brutal-card p-8 sm:p-12 relative bg-[var(--background)]">
        {/* Decorative stickers */}
        <div className="absolute -top-3.5 -right-3 sticker bg-[var(--coral)] text-white">
          ERR // 404
        </div>
        <div className="absolute -bottom-3 -left-3 sticker bg-[var(--yellow)]">
          LOST ROUTE
        </div>

        <div className="font-mono text-xs font-bold uppercase tracking-widest opacity-50 mb-2">
          SYSTEM NOTICE
        </div>

        <h1 className="font-display text-6xl sm:text-8xl font-black mb-3 tracking-tighter">
          404
        </h1>

        <div className="inline-block brutal-border-2 px-3 py-1 bg-[var(--yellow)] mb-5">
          <span className="font-mono text-xs font-bold uppercase">PAGE NOT FOUND</span>
        </div>

        <p className="font-body text-sm sm:text-base opacity-80 mb-8 leading-relaxed max-w-md mx-auto">
          The requested coordinate does not exist or has been restructured during the portfolio
          redesign. Return home to continue exploring.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="brutal-btn px-6 py-3 bg-[var(--coral)] text-white font-display text-sm font-bold uppercase tracking-wider"
            style={{ borderRadius: 0 }}
          >
            Return to Home →
          </Link>
          <Link
            to="/projects"
            className="brutal-btn px-6 py-3 bg-[var(--sky-blue)] font-display text-sm font-bold uppercase tracking-wider"
            style={{ borderRadius: 0 }}
          >
            Browse Projects
          </Link>
        </div>
      </div>
    </div>
  );
};