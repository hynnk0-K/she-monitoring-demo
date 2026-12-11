'use client';

import React from 'react';
import { AdvancedMarker } from '@vis.gl/react-google-maps';
import { Thermometer, Wind, Zap, Flame, Droplets } from 'lucide-react';
import {
  PLANT5_SENSORS,
  PLANT5_CATEGORY_CONFIG,
  PLANT5_STATUS_CONFIG,
  type Plant5Sensor,
  type Plant5SensorCategory,
} from '@/entities/monitoring/model/plant5Sensors';

const CATEGORY_ICONS = {
  temp: Thermometer,
  gas: Wind,
  electric: Zap,
  fire: Flame,
  env: Droplets,
} as const;

interface Plant5EnvironmentMarkersProps {
  categoryFilter?: Plant5SensorCategory | 'all';
  showIssuesOnly?: boolean;
  selectedSensorId?: string | null;
  onSensorSelect?: (sensor: Plant5Sensor) => void;
}

function SensorMarkerContent({
  sensor,
  isSelected,
  onClick,
}: {
  sensor: Plant5Sensor;
  isSelected: boolean;
  onClick: () => void;
}) {
  const cat = PLANT5_CATEGORY_CONFIG[sensor.category];
  const st = PLANT5_STATUS_CONFIG[sensor.status];
  const Icon = CATEGORY_ICONS[sensor.category];

  return (
    <div
      onClick={onClick}
      style={{
        backgroundColor: 'rgba(8, 18, 38, 0.92)',
        border: isSelected ? `2px solid #fff` : `1.5px solid ${st.color}60`,
        borderRadius: 7,
        padding: '5px 9px',
        minWidth: 90,
        backdropFilter: 'blur(6px)',
        boxShadow: isSelected
          ? `0 2px 16px rgba(255,255,255,0.2), 0 0 0 2px ${st.color}`
          : `0 2px 10px rgba(0,0,0,0.6), 0 0 0 1px ${st.color}30`,
        cursor: 'pointer',
        userSelect: 'none',
        transform: isSelected ? 'scale(1.1)' : 'none',
        transition: 'transform 0.15s, box-shadow 0.15s',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 3 }}>
        <Icon size={11} color={cat.color} />
        <span style={{ color: '#e2e8f0', fontSize: 11, fontWeight: 700, letterSpacing: '0.02em' }}>
          {sensor.id}
        </span>
        <div style={{ flex: 1 }} />
        <div
          style={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            backgroundColor: st.color,
            boxShadow: `0 0 5px ${st.color}`,
          }}
        />
      </div>
      <div style={{ fontSize: 10, color: '#94a3b8', marginBottom: 2 }}>{sensor.label}</div>
      <div style={{ fontSize: 11, color: st.color, fontWeight: 600 }}>{st.label}</div>
    </div>
  );
}

export function Plant5EnvironmentMarkers({
  categoryFilter = 'all',
  showIssuesOnly = false,
  selectedSensorId = null,
  onSensorSelect,
}: Plant5EnvironmentMarkersProps) {
  const visible = PLANT5_SENSORS.filter(
    (s) =>
      (categoryFilter === 'all' || s.category === categoryFilter) &&
      (!showIssuesOnly || s.status !== 'normal')
  );

  return (
    <>
      {visible.map((sensor) => (
        <AdvancedMarker
          key={sensor.id}
          position={{ lat: sensor.lat, lng: sensor.lng }}
          zIndex={selectedSensorId === sensor.id ? 20 : 10}
        >
          <SensorMarkerContent
            sensor={sensor}
            isSelected={selectedSensorId === sensor.id}
            onClick={() => onSensorSelect?.(sensor)}
          />
        </AdvancedMarker>
      ))}
    </>
  );
}
