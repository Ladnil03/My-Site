import { Link } from 'react-router-dom';
import { profile } from '../data/profile';

export const SiteFooter = () => {
  return (
    <footer className="border-t-3 border-[var(--foreground)] bg-[var(--background)]" style={{ borderTop: '3px solid #000' }}>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <span className="font-display text-2xl font-black tracking-tighter">
              N<span className="inline-block w-2 h-2 bg-[var(--coral)] ml-0.5 mb-1" />L
            </span>
            <div className="font-mono text-xs font-bold text-[var(--coral)] mt-1">
              AI & BACKEND ENGINEER
            </div>
            <p className="font-body text-sm mt-3 opacity-75 max-w-sm leading-relaxed">
              Specialized in production backends, RAG document pipelines, multi-agent architectures,
              and AI runtime security.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="brutal-label bg-[var(--yellow)]">CHARUSAT AIML</span>
              <span className="brutal-label bg-[var(--sky-blue)]">GUJARAT, INDIA</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest mb-4 opacity-50">
              NAVIGATION
            </h4>
            <div className="flex flex-col gap-2">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About (My Story)' },
                { to: '/projects', label: 'Projects Archive' },
                { to: '/contact', label: 'Contact' },
              ].map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className="font-body text-sm font-semibold hover:text-[var(--coral)] transition-colors w-fit"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest mb-4 opacity-50">
              CONNECT
            </h4>
            <div className="flex flex-col gap-2">
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-sm font-semibold hover:text-[var(--coral)] transition-colors w-fit"
              >
                GitHub ↗
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-sm font-semibold hover:text-[var(--coral)] transition-colors w-fit"
              >
                LinkedIn ↗
              </a>
              <a
                href={profile.social.kaggle}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-sm font-semibold hover:text-[var(--coral)] transition-colors w-fit"
              >
                Kaggle ↗
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="font-body text-sm font-semibold hover:text-[var(--coral)] transition-colors w-fit break-all"
              >
                {profile.email} ↗
              </a>
            </div>
          </div>
        </div>

        <div className="border-t-2 border-[var(--foreground)] pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-mono text-xs opacity-60">
            © {new Date().getFullYear()} Nil Lad. Handcrafted Neo-Brutalist Architecture.
          </p>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.65rem] opacity-50">
              #FFFDF5 warm paper • 4px hard shadow
            </span>
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-btn px-3 py-1 bg-[var(--yellow)] font-mono text-xs font-bold uppercase"
              style={{ borderRadius: 0 }}
            >
              GitHub Profile ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
