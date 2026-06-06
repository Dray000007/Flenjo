import { createContext, useContext, useReducer } from 'react';

const AppContext = createContext(null);

const initialState = {
  currentLocation: null,       // { name, lat, lon, country }
  savedLocations:  [],         // array of location objects
  defaultLocationId: null,     // id of default location
  units: {
    temperature: 'celsius',    // 'celsius' | 'fahrenheit'
    windSpeed:   'kmh',        // 'kmh' | 'mph' | 'ms'
  },
  preferences: {
    showAirQuality:  true,
    showRecommendations: true,
    showScores: true,
  },
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOCATION':
      return { ...state, currentLocation: action.payload };
    case 'SET_SAVED_LOCATIONS':
      return { ...state, savedLocations: action.payload };
    case 'SET_DEFAULT_LOCATION':
      return { ...state, defaultLocationId: action.payload };
    case 'SET_UNITS':
      return { ...state, units: { ...state.units, ...action.payload } };
    case 'SET_PREFERENCES':
      return { ...state, preferences: { ...state.preferences, ...action.payload } };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState, (init) => {
    try {
      const saved = localStorage.getItem('flenjo-app-state');
      return saved ? { ...init, ...JSON.parse(saved) } : init;
    } catch {
      return init;
    }
  });

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
