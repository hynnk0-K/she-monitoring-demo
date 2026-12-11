'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import { GoogleMapComponent } from './GoogleMapComponent';

export function WorldMap() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

  if (!apiKey) {
    return (
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#64748b',
          fontSize: 14,
        }}
      >
        API 키를 설정해주세요
      </div>
    );
  }

  return (
    <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
      <GoogleMapComponent apiKey={apiKey} />
    </div>
  );
}
