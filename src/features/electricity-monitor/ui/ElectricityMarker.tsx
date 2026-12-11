'use client';

import React from 'react';
import { Tooltip } from '@mui/material';
import { Zap, MessageCircleWarning } from 'lucide-react';
import type { ElectricityAlarmPoint } from '@/entities/electricity/model/types';
import { SEVERITY_COLORS } from '@/shared/config/severityColors';

interface ElectricityMarkerProps {
  point: ElectricityAlarmPoint;
  isSelected: boolean;
  onClick: (id: string) => void;
  /** 알람 포커스 모드: 해당 포인트만 강제 깜빡임 */
  forceBlink?: boolean;
}

export function ElectricityMarker({
  point,
  isSelected,
  onClick,
  forceBlink = false,
}: ElectricityMarkerProps) {
  const [isBadgeVisible, setIsBadgeVisible] = React.useState(true);

  const shouldBlink = forceBlink || point.severity !== '정보';

  React.useEffect(() => {
    if (shouldBlink) {
      const interval = setInterval(() => {
        setIsBadgeVisible((prev) => !prev);
      }, 500);
      return () => clearInterval(interval);
    } else {
      setIsBadgeVisible(true);
    }
  }, [shouldBlink]);

  const color = SEVERITY_COLORS[point.severity] ?? SEVERITY_COLORS['정보'];

  return (
    <Tooltip
      title={
        <div>
          <div style={{ fontWeight: 600 }}>{point.label}</div>
          <div>
            {point.value.toLocaleString()} {point.unit} · {point.severity}
          </div>
        </div>
      }
      arrow
      placement="top"
    >
      <div
        onClick={() => onClick(point.id)}
        style={{
          position: 'absolute',
          left: `${point.x}%`,
          top: `${point.y}%`,
          transform: 'translate(-50%, -50%)',
          cursor: 'pointer',
          zIndex: 10,
        }}
      >
        <div
          style={{
            position: 'relative',
            width: 36,
            height: 36,
            borderRadius: '50%',
            backgroundColor: color,
            border: isSelected ? '3px solid #003d7a' : '2px solid white',
            boxShadow: isSelected
              ? '0 0 0 3px rgba(0,61,122,0.3), 0 2px 8px rgba(0,0,0,0.3)'
              : '0 2px 6px rgba(0,0,0,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: shouldBlink ? (isBadgeVisible ? 1 : 0.4) : 1,
            transition: 'opacity 0.3s ease, box-shadow 0.2s ease',
          }}
        >
          <Zap size={18} color="white" fill="white" />
          {point.severity !== '정보' && (
            <div
              style={{
                position: 'absolute',
                top: -10,
                right: -10,
                width: 24,
                height: 24,
                borderRadius: '50%',
                backgroundColor: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
              }}
            >
              <MessageCircleWarning size={20} color="#b71c1c" strokeWidth={2.5} />
            </div>
          )}
        </div>

        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            marginTop: 4,
            backgroundColor: 'rgba(0, 44, 95, 0.85)',
            color: 'white',
            padding: '2px 8px',
            borderRadius: 8,
            fontSize: 11,
            fontWeight: 600,
            whiteSpace: 'nowrap',
          }}
        >
          {point.value} {point.unit}
        </div>
      </div>
    </Tooltip>
  );
}
