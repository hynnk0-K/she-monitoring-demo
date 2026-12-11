'use client';

import React, { createContext, useContext, useCallback, useState, useRef } from 'react';

interface MapNavigationContextValue {
  /** 사이드바에서 현재 선택된 지역 표시용 */
  selectedRegion: string;
  /** 사이드바 → 지도로 지역 변경 요청 */
  onRegionChange: (regionId: string) => void;
  /** GoogleMapComponent가 자신의 핸들러를 등록 */
  register: (cb: (regionId: string) => void) => void;
  /** GoogleMapComponent가 내부 상태 변경 시 사이드바 표시 동기화 */
  sync: (regionId: string) => void;
}

const MapNavigationContext = createContext<MapNavigationContextValue | null>(null);

export function MapNavigationProvider({ children }: { children: React.ReactNode }) {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const handlerRef = useRef<((regionId: string) => void) | null>(null);

  const register = useCallback((cb: (regionId: string) => void) => {
    handlerRef.current = cb;
  }, []);

  const onRegionChange = useCallback((regionId: string) => {
    handlerRef.current?.(regionId);
  }, []);

  const sync = useCallback((regionId: string) => {
    setSelectedRegion(regionId);
  }, []);

  return (
    <MapNavigationContext.Provider value={{ selectedRegion, onRegionChange, register, sync }}>
      {children}
    </MapNavigationContext.Provider>
  );
}

export function useMapNavigation() {
  return useContext(MapNavigationContext);
}
