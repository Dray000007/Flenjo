import { createBrowserRouter } from 'react-router-dom';
import RootLayout from '@/layouts/RootLayout';
import Home from '@/pages/Home';
import SavedLocations from '@/pages/SavedLocations';
import Settings from '@/pages/Settings';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true,           element: <Home />           },
      { path: 'saved-locations', element: <SavedLocations /> },
      { path: 'settings',      element: <Settings />       },
    ],
  },
]);
