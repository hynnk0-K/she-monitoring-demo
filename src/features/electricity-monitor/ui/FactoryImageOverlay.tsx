'use client';

import React from 'react';
import { Typography } from '@mui/material';
import type { ElectricityAlarmPoint } from '@/entities/electricity/model/types';
import { ElectricityMarker } from './ElectricityMarker';

interface FactoryImageOverlayProps {
  points: ElectricityAlarmPoint[];
  selectedPointId: string | null;
  onPointClick: (id: string) => void;
  /** 알람 포커스 시 깜빡일 포인트 id */
  blinkPointId?: string | null;
  /** 상단 제목 숨김 (상위 레이아웃에서 제목 별도 배치 시) */
  hideTitle?: boolean;
}

export function FactoryImageOverlay({
  points,
  selectedPointId,
  onPointClick,
  blinkPointId = null,
  hideTitle = false,
}: FactoryImageOverlayProps) {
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
          src="/factory-site5-electricity.png"
          alt="제조 5공장 적산전력량 모니터링 배치도"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            display: 'block',
          }}
        />

        {points.map((point) => (
          <ElectricityMarker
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
