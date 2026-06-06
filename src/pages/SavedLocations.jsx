import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Star, MapPin, PlusCircle } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useSavedLocations } from '@/hooks/useSavedLocations';
import LocationSearch from '@/components/ui/LocationSearch';
import LocationCard from '@/components/locations/LocationCard';

export default function SavedLocations() {
  const { dispatch } = useApp();
  const navigate = useNavigate();
  const { locations, saveLocation, removeLocation, setDefault, isDefault } = useSavedLocations();

  const handleAdd = (loc) => {
    saveLocation(loc);
  };

  const handleSelect = (loc) => {
    dispatch({ type: 'SET_LOCATION', payload: loc });
    navigate('/');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6 max-w-2xl"
    >
      <div>
        <h1 className="font-display text-3xl lg:text-4xl font-700 text-white">Saved Locations</h1>
        <p className="text-slate-400 mt-1 text-sm">
          {locations.length} saved · Tap a city to view its weather
        </p>
      </div>

      {/* Add location */}
      <div className="glass-card p-5">
        <p className="text-sm font-medium text-white mb-3 flex items-center gap-2">
          <PlusCircle className="w-4 h-4 text-aurora-teal" />
          Add a location
        </p>
        <LocationSearch
          onSelect={handleAdd}
          placeholder="Search and save a city…"
        />
      </div>

      {/* Location list */}
      {locations.length === 0 ? (
        <div className="glass-card p-10 flex flex-col items-center justify-center gap-4">
          <Star className="w-10 h-10 text-slate-600" />
          <div className="text-center">
            <p className="text-white font-medium">No saved locations yet</p>
            <p className="text-slate-400 text-sm mt-1">Search above to add your first city</p>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          {locations.map((loc, i) => (
            <LocationCard
              key={loc.id}
              location={loc}
              index={i}
              isDefault={isDefault(loc.id)}
              onSetDefault={setDefault}
              onRemove={removeLocation}
              onSelect={handleSelect}
            />
          ))}
        </div>
      )}

      <p className="text-xs text-slate-600 flex items-center gap-1.5">
        <Star className="w-3 h-3" />
        Star a location to set it as your default
      </p>
    </motion.div>
  );
}
