'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Thermometer, Wind, Zap, Flame, Droplets } from 'lucide-react';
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

const STATUS_ORDER: Record<string, number> = { danger: 0, warning: 1, normal: 2 };

const FILTER_CATEGORIES: Array<{ key: Plant5SensorCategory | 'all'; label: string }> = [
  { key: 'all', label: '전체' },
  { key: 'temp', label: '체감온도' },
  { key: 'gas', label: '유해가스' },
  { key: 'electric', label: '전기기준' },
  { key: 'fire', label: '방재설비' },
  { key: 'env', label: '환경설비' },
];

interface Plant5SensorPanelProps {
  isCollapsed: boolean;
  onToggleCollapsed: (collapsed: boolean) => void;
  onClose: () => void;
  selectedSensorId: string | null;
  onSensorSelect: (sensor: Plant5Sensor) => void;
}

export function Plant5SensorPanel({
  isCollapsed,
  onToggleCollapsed,
  onClose,
  selectedSensorId,
  onSensorSelect,
}: Plant5SensorPanelProps) {
  const [categoryFilter, setCategoryFilter] = useState<Plant5SensorCategory | 'all'>('all');
  const [showIssuesOnly, setShowIssuesOnly] = useState(false);
  const selectedItemRef = useRef<HTMLButtonElement>(null);

  const totalDanger = PLANT5_SENSORS.filter((s) => s.status === 'danger').length;
  const totalWarning = PLANT5_SENSORS.filter((s) => s.status === 'warning').length;

  const filtered = PLANT5_SENSORS.filter(
    (s) =>
      (categoryFilter === 'all' || s.category === categoryFilter) &&
      (!showIssuesOnly || s.status !== 'normal')
  ).sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status]);

  useEffect(() => {
    if (selectedSensorId) {
      selectedItemRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [selectedSensorId]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 16,
        right: 16,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'flex-start',
        gap: 8,
      }}
    >
      {isCollapsed && (
        <button
          type="button"
          onClick={() => onToggleCollapsed(false)}
          style={{
            width: 32,
            height: 64,
            border: '1px solid rgba(255,255,255,0.18)',
            borderRadius: 8,
            backgroundColor: 'rgba(7, 20, 45, 0.92)',
            color: '#e2e8f0',
            cursor: 'pointer',
          }}
          aria-label="센서 패널 펼치기"
        >
          <ChevronLeft size={16} />
        </button>
      )}

      {!isCollapsed && (
        <div
          style={{
            width: 320,
            maxHeight: 'calc(100vh - 120px)',
            display: 'flex',
            flexDirection: 'column',
            borderRadius: 10,
            border: '1px solid rgba(255,255,255,0.18)',
            backgroundColor: 'rgba(7, 20, 45, 0.95)',
            color: '#e2e8f0',
            boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
            overflow: 'hidden',
          }}
        >
          {/* Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              padding: '10px 12px',
              borderBottom: '1px solid rgba(255,255,255,0.12)',
              flexShrink: 0,
            }}
          >
            <div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>제조 5공장 센서 현황</div>
              <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 3, display: 'flex', gap: 10 }}>
                <span>전체 {PLANT5_SENSORS.length}개</span>
                {totalDanger > 0 && (
                  <span style={{ color: '#ef4444', fontWeight: 700 }}>위험 {totalDanger}</span>
                )}
                {totalWarning > 0 && (
                  <span style={{ color: '#f59e0b', fontWeight: 700 }}>경고 {totalWarning}</span>
                )}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 2 }}>
              <button
                type="button"
                onClick={onClose}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: '#64748b',
                  cursor: 'pointer',
                  fontSize: 11,
                  padding: '2px 4px',
                }}
              >
                닫기
              </button>
              <button
                type="button"
                onClick={() => onToggleCollapsed(true)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: '#cbd5e1',
                  cursor: 'pointer',
                  padding: 0,
                  display: 'flex',
                }}
                aria-label="패널 접기"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Filters */}
          <div
            style={{
              padding: '8px 12px',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              flexShrink: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 7,
            }}
          >
            {/* Category chips */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
              {FILTER_CATEGORIES.map(({ key, label }) => {
                const isActive = categoryFilter === key;
                const cfg = key !== 'all' ? PLANT5_CATEGORY_CONFIG[key] : null;
                const activeColor = cfg?.color ?? '#3b82f6';
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCategoryFilter(key)}
                    style={{
                      padding: '3px 9px',
                      borderRadius: 12,
                      border: isActive
                        ? `1px solid ${activeColor}`
                        : '1px solid rgba(255,255,255,0.15)',
                      backgroundColor: isActive
                        ? `${activeColor}22`
                        : 'rgba(255,255,255,0.04)',
                      color: isActive ? activeColor : '#94a3b8',
                      fontSize: 11,
                      fontWeight: isActive ? 700 : 400,
                      cursor: 'pointer',
                      transition: 'all 0.12s',
                    }}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Issues-only toggle */}
            <button
              type="button"
              onClick={() => setShowIssuesOnly((v) => !v)}
              style={{
                alignSelf: 'flex-start',
                padding: '3px 9px',
                borderRadius: 12,
                border: showIssuesOnly
                  ? '1px solid #f59e0b'
                  : '1px solid rgba(255,255,255,0.15)',
                backgroundColor: showIssuesOnly
                  ? 'rgba(245,158,11,0.15)'
                  : 'rgba(255,255,255,0.04)',
                color: showIssuesOnly ? '#f59e0b' : '#94a3b8',
                fontSize: 11,
                fontWeight: showIssuesOnly ? 700 : 400,
                cursor: 'pointer',
                transition: 'all 0.12s',
              }}
            >
              이상만 보기
            </button>
          </div>

          {/* Sensor list */}
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {filtered.length === 0 ? (
              <div
                style={{
                  padding: 24,
                  textAlign: 'center',
                  color: '#475569',
                  fontSize: 12,
                }}
              >
                해당하는 센서가 없습니다
              </div>
            ) : (
              filtered.map((sensor) => {
                const catCfg = PLANT5_CATEGORY_CONFIG[sensor.category];
                const stCfg = PLANT5_STATUS_CONFIG[sensor.status];
                const isSelected = selectedSensorId === sensor.id;
                const Icon = CATEGORY_ICONS[sensor.category];

                return (
                  <button
                    key={sensor.id}
                    type="button"
                    ref={isSelected ? selectedItemRef : undefined}
                    onClick={() => onSensorSelect(sensor)}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '9px 12px',
                      borderTop: 'none',
                      borderRight: 'none',
                      borderBottom: '1px solid rgba(255,255,255,0.06)',
                      borderLeft: `3px solid ${isSelected ? stCfg.color : 'transparent'}`,
                      backgroundColor: isSelected ? 'rgba(255,255,255,0.07)' : 'transparent',
                      color: '#e2e8f0',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      transition: 'background-color 0.12s',
                    }}
                  >
                    {/* Status dot */}
                    <div
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        backgroundColor: stCfg.color,
                        boxShadow:
                          sensor.status !== 'normal' ? `0 0 6px ${stCfg.color}` : undefined,
                        flexShrink: 0,
                      }}
                    />

                    {/* Category icon */}
                    <Icon size={13} color={catCfg.color} style={{ flexShrink: 0 }} />

                    {/* Sensor info */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                          marginBottom: 2,
                        }}
                      >
                        <span
                          style={{ fontSize: 10, fontWeight: 700, color: '#64748b', flexShrink: 0 }}
                        >
                          {sensor.id}
                        </span>
                        <span
                          style={{
                            fontSize: 12,
                            fontWeight: 600,
                            color: '#e2e8f0',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {sensor.label}
                        </span>
                      </div>
                      <div style={{ fontSize: 11, color: '#475569' }}>
                        <span style={{ color: catCfg.color }}>{catCfg.label}</span>
                        <span style={{ margin: '0 5px', color: '#334155' }}>·</span>
                        <span style={{ color: stCfg.color, fontWeight: 600 }}>{stCfg.label}</span>
                        <span style={{ margin: '0 5px', color: '#334155' }}>·</span>
                        <span>{sensor.value}</span>
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
