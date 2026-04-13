import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { homeAnchors, navItems } from '../../data/site';
import { ActionButton } from '../common/ActionButton';

export function Navbar() {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  const shellClasses = isScrolled
    ? 'border-white/10 bg-black/45 shadow-panel backdrop-blur-xl'
    : 'border-transparent bg-transparent';

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="container-shell pt-4">
        <motion.div
          className={`rounded-full border px-3 py-2.5 transition duration-300 ${shellClasses}`}
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <div className="flex items-center justify-between gap-3">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/35 bg-accent/10 text-lg font-bold text-accentSoft">
                G
              </div>
              <div>
                <div className="font-display text-xl leading-none text-ink sm:text-2xl">Grapi Cafe</div>
                <div className="text-[0.6rem] uppercase tracking-[0.32em] text-muted">
                  New Delhi
                </div>
              </div>
            </Link>

            <nav className="hidden items-center gap-5 xl:flex">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `text-sm transition hover:text-accentSoft ${
                      isActive ? 'text-accentSoft' : 'text-muted'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <ActionButton to="/booking" className="px-4 py-2.5 text-[11px]">
                Reserve
              </ActionButton>
            </div>

            <button
              type="button"
              onClick={() => setOpen((current) => !current)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-ink lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </motion.div>

        <AnimatePresence>
          {open ? (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass-panel mt-3 overflow-hidden px-4 py-5 lg:hidden"
            >
              <div className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `rounded-2xl px-3 py-2 text-sm ${
                        isActive ? 'bg-accent/10 text-accentSoft' : 'text-muted'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <div className="mt-2 h-px bg-white/10" />
                {homeAnchors.map((item) => (
                  <Link key={item.path} to={item.path} className="px-3 text-sm text-muted">
                    {item.label}
                  </Link>
                ))}
                <div className="pt-2">
                  <ActionButton to="/booking" className="w-full justify-center text-xs">
                    Reserve Table
                  </ActionButton>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
