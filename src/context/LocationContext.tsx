import { createContext, useState, useContext, ReactNode } from 'react';

// Define the structure for a mine location
interface MineLocation {
  name: string;
  lat: number;
  lon: number;
}

// Define the shape of the context's value
interface LocationContextType {
  selectedMine: MineLocation;
  setSelectedMine: (mine: MineLocation) => void;
  mineLocations: MineLocation[];
}

// Store the single source of truth for locations here
const mineLocations: MineLocation[] = [
  { name: 'Neyveli Lignite Mine, Tamil Nadu', lat: 11.61, lon: 79.48 },
  { name: 'Gevra Mine, Chhattisgarh', lat: 22.35, lon: 82.55 },
  { name: 'Jharia Coalfield, Jharkhand', lat: 23.75, lon: 86.42 },
  { name: 'Talcher Coalfield, Odisha', lat: 20.95, lon: 85.22 },
  { name: 'Singrauli Coalfield, Madhya Pradesh', lat: 24.19, lon: 82.67 },
];

// Create the context
const LocationContext = createContext<LocationContextType | undefined>(undefined);

// Create the provider component that will wrap your app
export function LocationProvider({ children }: { children: ReactNode }) {
  const [selectedMine, setSelectedMine] = useState<MineLocation>(mineLocations[0]);

  const value = {
    selectedMine,
    setSelectedMine,
    mineLocations,
  };

  return (
    <LocationContext.Provider value={value}>
      {children}
    </LocationContext.Provider>
  );
}

// Create a custom hook for easy access to the context
export function useLocation() {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
}