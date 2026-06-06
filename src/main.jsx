import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { AppProvider, useApp } from './context/AppContext.jsx';
import { VoiceProvider } from './context/VoiceContext.jsx';
import './index.css';

function DefaultLocationLoader({ children }) {
  const { state, dispatch } = useApp();
  useEffect(() => {
    if (state.currentLocation) return;
    try {
      const defaultId = localStorage.getItem('flenjo-default-location');
      if (!defaultId) return;
      const saved = JSON.parse(localStorage.getItem('flenjo-saved-locations') || '[]');
      const loc = saved.find(l => l.id === defaultId);
      if (loc) dispatch({ type: 'SET_LOCATION', payload: loc });
    } catch {}
  }, []);
  return children;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <AppProvider>
        <VoiceProvider>
          <DefaultLocationLoader>
            <App />
          </DefaultLocationLoader>
        </VoiceProvider>
      </AppProvider>
    </ThemeProvider>
  </React.StrictMode>,
);
