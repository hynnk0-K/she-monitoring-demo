'use client';

import React from 'react';
import { Typography } from '@mui/material';
import type { SafetyAlarmPoint } from '@/entities/safety/model/types';
import { SafetyMarker } from './SafetyMarker';

interface SafetyFactoryOverlayProps {
  points: SafetyAlarmPoint[];
  selectedPointId: string | null;
  onPointClick: (id: string) => void;
  blinkPointId?: string | null;
  hideTitle?: boolean;
}

export function SafetyFactoryOverlay({
  points,
  selectedPointId,
  onPointClick,
  blinkPointId = null,
  hideTitle = false,
}: SafetyFactoryOverlayProps) {
  return (
    <div
      style={{
        backgroundColor: '#f5f5f5',
        borderRadius: 8,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {!hideTitle && (
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1, color: '#002c5f' }}>
          안전 - 화재 모니터링
        </Typography>
      )}

      <div
        style={{
          position: 'relative',
          flex: 1,
          borderRadius: 8,
          overflow: 'hidden',
          backgroundColor: 'white',
        }}
      >
        <img
          src="/factory-site5-safety-fire.png"
          alt="제조 5공장 화재(연기) 모니터링 배치도"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            display: 'block',
          }}
        />

        {points.map((point) => (
          <SafetyMarker
            key={point.id}
            point={point}
            isSelected={selectedPointId === point.id}
            onClick={onPointClick}
            forceBlink={blinkPointId === point.id}
          />
        ))}
      </div>
    </div>
  );
}
