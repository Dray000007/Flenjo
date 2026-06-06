import { useState, useRef, useEffect } from 'react';
import { Search, MapPin, Loader2, Navigation, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { searchLocations } from '@/services/geocodingService';
import { useGeolocation } from '@/hooks/useGeolocation';

export default function LocationSearch({ onSelect, placeholder = 'Search city…' }) {
  const [query,    setQuery]    = useState('');
  const [results,  setResults]  = useState([]);
  const [searching,setSearching]= useState(false);
  const [open,     setOpen]     = useState(false);
  const [gpsErr,   setGpsErr]   = useState('');
  const debounceRef = useRef(null);
  const wrapRef     = useRef(null);
  const { detect, loading: gpsLoading } = useGeolocation();

  // Close dropdown on outside click
  useEffect(() => {
    const handler = e => { if (!wrapRef.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    if (query.length < 2) { setResults([]); setOpen(false); return; }
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      setSearching(true);
      try {
        const locs = await searchLocations(query);
        setResults(locs);
        setOpen(locs.length > 0);
      } catch { setResults([]); }
      finally { setSearching(false); }
    }, 350);
    return () => clearTimeout(debounceRef.current);
  }, [query]);

  const handleSelect = (loc) => {
    setQuery(''); setOpen(false); setGpsErr('');
    onSelect(loc);
  };

  const handleGPS = async () => {
    setGpsErr('');
    const loc = await detect();
    if (loc) {
      handleSelect(loc);
    } else {
      setGpsErr('Could not detect location — try searching manually');
    }
  };

  return (
    <div className="relative w-full max-w-md" ref={wrapRef}>
      <div className="flex items-center gap-2 glass-card px-4 py-3 rounded-xl transition-all"
        style={{ border: open ? '1px solid var(--accent-1)' : undefined }}>
        {searching
          ? <Loader2 className="w-4 h-4 animate-spin shrink-0" style={{ color: 'var(--accent-1)' }} />
          : <Search  className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
        }
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-sm outline-none"
          style={{ color: 'var(--text-primary)' }}
        />
        <button
          onClick={handleGPS}
          disabled={gpsLoading}
          title="Detect my location"
          className="p-1 rounded-lg transition-colors cursor-pointer disabled:opacity-40"
          style={{ color: gpsLoading ? 'var(--accent-2)' : 'var(--text-muted)' }}
        >
          {gpsLoading
            ? <Loader2 className="w-4 h-4 animate-spin" />
            : <Navigation className="w-4 h-4" />
          }
        </button>
      </div>

      {/* GPS error inline */}
      <AnimatePresence>
        {gpsErr && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 mt-1.5 px-1 text-xs"
            style={{ color: '#f87171' }}
          >
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            {gpsErr}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search results dropdown */}
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            className="absolute top-full mt-2 left-0 right-0 glass-card rounded-xl overflow-hidden z-50 py-1"
          >
            {results.map(loc => (
              <li key={loc.id}>
                <button
                  onClick={() => handleSelect(loc)}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors cursor-pointer"
                  style={{ ':hover': { background: 'var(--bg-card-hover)' } }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-card-hover)'}
                  onMouseLeave={e => e.currentTarget.style.background = ''}
                >
                  <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-2)' }} />
                  <div>
                    <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                      {loc.name}
                    </span>
                    <span className="text-xs ml-1.5" style={{ color: 'var(--text-muted)' }}>
                      {loc.admin1}{loc.admin1 ? ', ' : ''}{loc.country}
                    </span>
                  </div>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
