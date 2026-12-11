import { Suspense } from 'react';
import { MapResetProvider } from '@/shared/context/MapResetContext';
import { MapNavigationProvider } from '@/shared/context/MapNavigationContext';
import { MainLayout } from '@/widgets/main-layout/ui/MainLayout';
import { WorldMap } from '@/widgets/world-map/ui/WorldMap';

export default function Home() {
  return (
    <MapResetProvider>
      <MapNavigationProvider>
        <MainLayout>
          <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
            <Suspense fallback={<div style={{ flex: 1, background: '#0a1929' }} />}>
              <WorldMap />
            </Suspense>
          </div>
        </MainLayout>
      </MapNavigationProvider>
    </MapResetProvider>
  );
}
