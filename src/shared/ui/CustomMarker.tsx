'use client';

import React from 'react';
import { AdvancedMarker } from '@vis.gl/react-google-maps';
import { MapPin } from 'lucide-react';
import type { Location } from '@/entities/location/model/types';
import { useAlarmContext } from '@/features/alarm/model/AlarmContext';

interface CustomMarkerProps {
  location: Location;
  onClick: () => void;
}

const getMarkerColor = (type: Location['type'], hasAlarm?: boolean, hasCritical?: boolean) => {
  switch (type) {
    case 'headquarters':
      return '#002c5f';
    case 'factory':
      return '#002c5f';
    case 'research':
      return '#002c5f';
    case 'regional_office':
      return '#002c5f';
    case 'sales_office':
      return '#002c5f';
    default:
      return '#002c5f';
  }
};

export function CustomMarker({ location: initialLocation, onClick }: CustomMarkerProps) {
  const { getLocationById } = useAlarmContext();
  const location = getLocationById(initialLocation.id) || initialLocation;

  const [isHovered, setIsHovered] = React.useState(false);
  const [isBadgeVisible, setIsBadgeVisible] = React.useState(true);

  const hasAlarm = location.sheStats && location.sheStats.activeAlarms > 0;
  const hasCritical = location.sheStats && location.sheStats.criticalAlarms > 0;
  const color = getMarkerColor(location.type, hasAlarm, hasCritical);

  React.useEffect(() => {
    if (hasAlarm) {
      const interval = setInterval(() => {
        setIsBadgeVisible((prev) => !prev);
      }, 500);
      return () => clearInterval(interval);
    } else {
      setIsBadgeVisible(true);
    }
  }, [hasAlarm]);

  return (
    <AdvancedMarker position={location.coordinates} onClick={onClick}>
      <div
        style={{
          cursor: 'pointer',
          position: 'relative',
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div
          style={{
            position: 'relative',
            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
            opacity: 1,
            transition: 'opacity 0.3s ease',
          }}
        >
          <MapPin fill={color} stroke="white" strokeWidth={1} size={36} />

          {hasAlarm && location.sheStats && (
            <div
              style={{
                position: 'absolute',
                top: '-10px',
                right: '-10px',
                backgroundColor: hasCritical ? '#dc2626' : '#f59e0b',
                color: 'white',
                borderRadius: '50%',
                width: '22px',
                height: '22px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '11px',
                fontWeight: 'bold',
                boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                border: '2px solid white',
                opacity: isBadgeVisible ? 1 : 0.2,
                transition: 'opacity 0.3s ease',
              }}
            >
              {location.sheStats.activeAlarms}
            </div>
          )}
        </div>
        {isHovered && (
          <div
            style={{
              position: 'absolute',
              top: '40px',
              left: '50%',
              transform: 'translateX(-50%)',
              backgroundColor: '#002c5f',
              color: 'white',
              padding: '4px 12px',
              borderRadius: '12px',
              fontSize: '13px',
              fontWeight: '600',
              whiteSpace: 'nowrap',
              boxShadow: '0 2px 6px rgba(0,0,0,0.25)',
            }}
          >
            {location.nameKo || location.name}
          </div>
        )}
      </div>
    </AdvancedMarker>
  );
}
