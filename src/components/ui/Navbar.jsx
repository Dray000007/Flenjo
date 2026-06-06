import { Link, useLocation } from 'react-router-dom';
import { Cloud, MapPin, Settings, Moon, Sun, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { useApp } from '@/context/AppContext';
import flenjoLogo from '@/assets/flenjo-favicon.png';

const NAV_LINKS = [
  { to: '/',                label: 'Weather',   icon: Cloud    },
  { to: '/saved-locations', label: 'Locations', icon: MapPin   },
  { to: '/settings',        label: 'Settings',  icon: Settings },
];

const navStyle = {
  background:   'var(--nav-bg)',
  borderColor:  'var(--border-subtle)',
  backdropFilter: 'blur(20px)',
};

export default function Navbar() {
  const { pathname }              = useLocation();
  const { isDark, toggleTheme }   = useTheme();
  const { state }                 = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* ── Desktop sidebar ─────────────────────────────────────── */}
      <nav
        style={navStyle}
        className="hidden lg:flex flex-col w-64 min-h-screen border-r px-4 py-6 gap-2 fixed left-0 top-0 z-40"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-2 mb-8">
          <img src={flenjoLogo} alt="Flenjo" className="w-9 h-9 rounded-xl object-cover" />
          <span className="font-display font-800 text-xl tracking-tight aurora-text">flenjo</span>
        </div>

        {/* Location pill */}
        {state.currentLocation && (
          <div className="px-4 mb-3">
            <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
              <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-2)' }} />
              <span className="truncate">{state.currentLocation.name}</span>
            </div>
          </div>
        )}

        {/* Nav links */}
        <div className="flex-1 flex flex-col gap-1">
          {NAV_LINKS.map(({ to, label, icon: Icon }) => {
            const active = pathname === to;
            return (
              <Link key={to} to={to} className={`nav-item ${active ? 'nav-item-active' : 'nav-item-inactive'}`}>
                <Icon className="w-4 h-4" />
                {label}
                {active && (
                  <motion.div layoutId="nav-indicator"
                    className="ml-auto w-1.5 h-1.5 rounded-full"
                    style={{ background: 'var(--accent-1)' }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer nav-item-inactive"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          {isDark ? 'Light mode' : 'Dark mode'}
        </button>
      </nav>

      {/* ── Mobile top bar ────────────────────────────────────────── */}
      <header
        style={navStyle}
        className="lg:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 border-b"
      >
        <div className="flex items-center gap-2.5">
          <img src={flenjoLogo} alt="Flenjo" className="w-8 h-8 rounded-lg object-cover" />
          <span className="font-display font-800 text-lg aurora-text">flenjo</span>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={toggleTheme} className="p-2 rounded-lg nav-item-inactive transition-all cursor-pointer">
            {isDark ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
          </button>
          <button onClick={() => setMobileOpen(o => !o)} className="p-2 rounded-lg nav-item-inactive transition-all cursor-pointer">
            {mobileOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
          </button>
        </div>
      </header>

      {/* ── Mobile drawer ─────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            style={navStyle}
            className="lg:hidden fixed top-[57px] left-0 right-0 z-40 border-b px-4 py-3 flex flex-col gap-1"
          >
            {NAV_LINKS.map(({ to, label, icon: Icon }) => {
              const active = pathname === to;
              return (
                <Link key={to} to={to} onClick={() => setMobileOpen(false)}
                  className={`nav-item ${active ? 'nav-item-active' : 'nav-item-inactive'}`}>
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
