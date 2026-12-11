'use client';

import React, { createContext, useContext, useCallback, useState } from 'react';

interface MapResetContextValue {
  registerReset: (resetFn: () => void) => void;
  resetMap: () => void;
}

const MapResetContext = createContext<MapResetContextValue | null>(null);

export function MapResetProvider({ children }: { children: React.ReactNode }) {
  const [resetFn, setResetFn] = useState<(() => void) | null>(null);

  const registerReset = useCallback((fn: () => void) => {
    setResetFn(() => fn);
  }, []);

  const resetMap = useCallback(() => {
    resetFn?.();
  }, [resetFn]);

  return (
    <MapResetContext.Provider value={{ registerReset, resetMap }}>
      {children}
    </MapResetContext.Provider>
  );
}

export function useMapReset() {
  const context = useContext(MapResetContext);
  return context;
}
