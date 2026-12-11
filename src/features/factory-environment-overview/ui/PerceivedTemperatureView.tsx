'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Thermometer, Move, Check } from 'lucide-react';

type SensorStatus = 'normal' | 'comm_error' | 'warning';

interface TempSensor {
  id: string;
  label: string;
  airTemp: number;
  feelsLike: number;
  status: SensorStatus;
  highlighted?: boolean;
}

interface FactorySection {
  id: string;
  name: string;
  columns: TempSensor[][];
  /** 지도 위 초기 위치 (% 기준). 편집 모드에서 드래그로 조정 가능. */
  x: number;
  y: number;
}

type PlantFactoryId = 'plant1' | 'plant2' | 'plant3' | 'plant4' | 'plant5';

// ─── 센서 데이터 ──────────────────────────────────────────────────────────────
const FACTORIES: FactorySection[] = [
  {
    id: 'common',
    name: '공통옥외',
    x: 0.6,
    y: 1.2,
    columns: [
      [
        { id: 'c1', label: '공통옥외-1', airTemp: 25.8, feelsLike: 25.8, status: 'normal' },
        {
          id: 'c2',
          label: '공통옥외-2',
          airTemp: 31.7,
          feelsLike: 31.7,
          status: 'normal',
          highlighted: true,
        },
        { id: 'c3', label: '공통옥외-3', airTemp: 26.1, feelsLike: 26.1, status: 'normal' },
      ],
    ],
  },
  {
    id: 'plant1',
    name: '1공장',
    x: 68.5,
    y: 1.9,
    columns: [
      [
        { id: 'p1-1', label: '1공장-1', airTemp: 25.9, feelsLike: 25.9, status: 'comm_error' },
        { id: 'p1-2', label: '1공장-2', airTemp: 30.1, feelsLike: 30.1, status: 'comm_error' },
        { id: 'p1-3', label: '1공장-3', airTemp: 27.6, feelsLike: 27.6, status: 'comm_error' },
        { id: 'p1-4', label: '1공장-4', airTemp: 42.2, feelsLike: 42.2, status: 'warning' },
        { id: 'p1-5', label: '1공장-5', airTemp: 26.7, feelsLike: 26.7, status: 'normal' },
      ],
    ],
  },
  {
    id: 'plant2',
    name: '2공장',
    x: 52.9,
    y: 23.2,
    columns: [
      [
        { id: 'p2-1', label: '2공장-1', airTemp: 37.5, feelsLike: 37.5, status: 'warning' },
        { id: 'p2-2', label: '2공장-2', airTemp: 23.0, feelsLike: 23.0, status: 'normal' },
      ],
    ],
  },
  {
    id: 'plant3',
    name: '3공장',
    x: 17.4,
    y: 0.9,
    columns: [
      [
        { id: 'p3-1', label: '3공장-1', airTemp: 27.2, feelsLike: 27.2, status: 'comm_error' },
        { id: 'p3-2', label: '3공장-2', airTemp: 27.1, feelsLike: 27.1, status: 'normal' },
        { id: 'p3-3', label: '3공장-3', airTemp: 22.6, feelsLike: 22.6, status: 'normal' },
        { id: 'p3-4', label: '3공장-4', airTemp: 23.8, feelsLike: 23.8, status: 'normal' },
      ],
    ],
  },
  {
    id: 'plant4',
    name: '4공장',
    x: 8.0,
    y: 55.4,
    columns: [
      [
        { id: 'p4-1', label: '4공장-1', airTemp: 27.1, feelsLike: 27.1, status: 'normal' },
        { id: 'p4-2', label: '4공장-2', airTemp: 22.6, feelsLike: 22.6, status: 'normal' },
        { id: 'p4-3', label: '4공장-3', airTemp: 23.8, feelsLike: 23.8, status: 'normal' },
      ],
    ],
  },
  {
    id: 'material',
    name: '소재공장',
    x: 29.8,
    y: 27.3,
    columns: [
      [
        { id: 'm1', label: '소재공장-1', airTemp: 24.7, feelsLike: 24.7, status: 'normal' },
        { id: 'm2', label: '소재공장-2', airTemp: 28.1, feelsLike: 28.1, status: 'normal' },
        { id: 'm3', label: '소재공장-3', airTemp: 27.1, feelsLike: 27.1, status: 'normal' },
        { id: 'm4', label: '소재공장-4', airTemp: 26.1, feelsLike: 26.1, status: 'normal' },
        { id: 'm5', label: '소재공장-5', airTemp: 27.7, feelsLike: 27.7, status: 'normal' },
        { id: 'm6', label: '소재공장-6', airTemp: 27.7, feelsLike: 27.7, status: 'normal' },
        { id: 'm7', label: '소재공장-7', airTemp: 26.8, feelsLike: 26.8, status: 'normal' },
        { id: 'm8', label: '소재공장-8', airTemp: 23.8, feelsLike: 23.8, status: 'normal' },
      ],
      [
        {
          id: 'm9',
          label: '소재공장-9',
          airTemp: 30.5,
          feelsLike: 30.5,
          status: 'normal',
          highlighted: true,
        },
        { id: 'm10', label: '소재공장-10', airTemp: 26.5, feelsLike: 26.5, status: 'normal' },
        { id: 'm11', label: '소재공장-11', airTemp: 29.5, feelsLike: 29.5, status: 'normal' },
        { id: 'm12', label: '소재공장-12', airTemp: 26.8, feelsLike: 26.8, status: 'normal' },
        {
          id: 'm13',
          label: '소재공장-13',
          airTemp: 35.4,
          feelsLike: 35.4,
          status: 'warning',
          highlighted: true,
        },
        { id: 'm14', label: '소재공장-14', airTemp: 27.7, feelsLike: 27.7, status: 'normal' },
        { id: 'm15', label: '소재공장-15', airTemp: 28.1, feelsLike: 28.1, status: 'normal' },
        { id: 'm16', label: '소재공장-16', airTemp: 29.3, feelsLike: 29.3, status: 'normal' },
      ],
    ],
  },
  {
    id: 'transmission',
    name: '변속기공장',
    x: 79.4,
    y: 36.4,
    columns: [
      [
        { id: 'tr1', label: '변속기-1', airTemp: 25.1, feelsLike: 25.1, status: 'normal' },
        { id: 'tr2', label: '변속기-2', airTemp: 24.4, feelsLike: 24.4, status: 'normal' },
        { id: 'tr3', label: '변속기-3', airTemp: 25.4, feelsLike: 25.4, status: 'normal' },
        { id: 'tr4', label: '변속기-4', airTemp: 25.2, feelsLike: 25.2, status: 'normal' },
        { id: 'tr5', label: '변속기-5', airTemp: 24.8, feelsLike: 24.8, status: 'normal' },
        { id: 'tr6', label: '변속기-6', airTemp: 26.0, feelsLike: 26.0, status: 'normal' },
        { id: 'tr7', label: '변속기-7', airTemp: 25.6, feelsLike: 25.6, status: 'normal' },
      ],
      [
        { id: 'tr8', label: '변속기-8', airTemp: 24.5, feelsLike: 24.5, status: 'normal' },
        { id: 'tr9', label: '변속기-9', airTemp: 24.9, feelsLike: 24.9, status: 'normal' },
        { id: 'tr10', label: '변속기-10', airTemp: 24.8, feelsLike: 24.8, status: 'normal' },
        { id: 'tr11', label: '변속기-11', airTemp: 25.1, feelsLike: 25.1, status: 'normal' },
        { id: 'tr12', label: '변속기-12', airTemp: 25.0, feelsLike: 25.0, status: 'normal' },
        { id: 'tr13', label: '변속기-13', airTemp: 24.2, feelsLike: 24.2, status: 'normal' },
        { id: 'tr14', label: '변속기-14', airTemp: 23.6, feelsLike: 23.6, status: 'normal' },
      ],
    ],
  },
  {
    id: 'seat',
    name: '시트공장',
    x: 67.5,
    y: 67.6,
    columns: [
      [
        { id: 'st1', label: '시트-1', airTemp: 22.5, feelsLike: 22.5, status: 'normal' },
        { id: 'st2', label: '시트-2', airTemp: 23.1, feelsLike: 23.1, status: 'normal' },
      ],
    ],
  },
  {
    id: 'plant5',
    name: '5공장',
    x: 56.5,
    y: 67.6,
    columns: [
      [
        { id: 'p5-1', label: '5공장-1', airTemp: 29.9, feelsLike: 29.9, status: 'normal' },
        {
          id: 'p5-2',
          label: '5공장-2',
          airTemp: 32.3,
          feelsLike: 32.3,
          status: 'warning',
          highlighted: true,
        },
      ],
    ],
  },
];

// ─── 센서 카드 ─────────────────────────────────────────────────────────────────
function SensorCard({ sensor }: { sensor: TempSensor }) {
  const isCommError = sensor.status === 'comm_error';
  const isWarning = sensor.status === 'warning';

  let bg = 'rgba(10, 25, 50, 0.88)';
  let border = '1px solid rgba(255,255,255,0.12)';
  if (isCommError) {
    bg = 'rgba(146, 64, 14, 0.92)';
    border = '1px solid #b45309';
  }
  if (isWarning) {
    bg = 'rgba(127, 29, 29, 0.92)';
    border = '1px solid #dc2626';
  }
  if (sensor.highlighted) border = '2px solid #22c55e';

  return (
    <div
      style={{ backgroundColor: bg, border, borderRadius: 4, padding: '4px 6px', minWidth: 144 }}
    >
      <div style={{ fontSize: 9, color: 'rgba(180,210,255,0.5)', marginBottom: 3, lineHeight: 1 }}>
        {sensor.label}
      </div>

      {isCommError && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#fbbf24', marginBottom: 2 }}>
            통신오류
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-around' }}>
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>
              {sensor.airTemp.toFixed(1)}
            </span>
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>
              {sensor.feelsLike.toFixed(1)}
            </span>
          </div>
        </div>
      )}

      {isWarning && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: '#fca5a5', marginBottom: 2 }}>
            체감온도 경고
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-around' }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#fef2f2' }}>
              {sensor.airTemp.toFixed(1)}
            </span>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#fef2f2' }}>
              {sensor.feelsLike.toFixed(1)}
            </span>
          </div>
        </div>
      )}

      {!isCommError && !isWarning && (
        <div style={{ display: 'flex' }}>
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Thermometer size={8} color="#7dd3fc" />
              <span style={{ fontSize: 8, color: '#7dd3fc' }}>기온</span>
            </div>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#e2e8f0' }}>
              {sensor.airTemp.toFixed(1)}
            </span>
          </div>
          <div style={{ width: 1, backgroundColor: 'rgba(255,255,255,0.08)', margin: '0 2px' }} />
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Thermometer size={8} color="#7dd3fc" />
              <span style={{ fontSize: 8, color: '#7dd3fc' }}>체감온도</span>
            </div>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#e2e8f0' }}>
              {sensor.feelsLike.toFixed(1)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── 공장 그룹 (지도 위 절대 위치) ────────────────────────────────────────────
interface FactoryGroupProps {
  factory: FactorySection;
  pos: { x: number; y: number };
  editMode: boolean;
  onDragStart: (id: string, e: React.MouseEvent) => void;
}

function FactoryGroup({ factory, pos, editMode, onDragStart }: FactoryGroupProps) {
  return (
    <div
      style={{
        position: 'absolute',
        left: `${pos.x}%`,
        top: `${pos.y}%`,
        zIndex: editMode ? 10 : 2,
        cursor: editMode ? 'grab' : 'default',
        userSelect: 'none',
      }}
      onMouseDown={(e) => editMode && onDragStart(factory.id, e)}
    >
      {/* 공장 헤더 */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0f3460 0%, #1a2a4a 100%)',
          border: editMode ? '1px dashed #60a5fa' : '1px solid rgba(130,185,235,0.35)',
          borderBottom: 'none',
          borderRadius: '5px 5px 0 0',
          padding: '5px 8px',
          display: 'flex',
          alignItems: 'center',
          gap: 5,
        }}
      >
        {editMode && <Move size={10} color="#60a5fa" />}
        <span style={{ fontSize: 12, fontWeight: 700, color: '#e2e8f0', whiteSpace: 'nowrap' }}>
          {factory.name}
        </span>
        {editMode && (
          <span style={{ fontSize: 9, color: '#60a5fa', marginLeft: 4 }}>
            ({pos.x.toFixed(1)}, {pos.y.toFixed(1)})
          </span>
        )}
      </div>

      {/* 센서 카드 그리드 */}
      <div
        style={{
          display: 'flex',
          gap: 3,
          padding: 4,
          backgroundColor: 'rgba(8, 18, 38, 0.82)',
          border: editMode ? '1px dashed #60a5fa' : '1px solid rgba(130,185,235,0.2)',
          borderRadius: '0 0 5px 5px',
          backdropFilter: 'blur(4px)',
        }}
      >
        {factory.columns.map((col, ci) => (
          <div key={ci} style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {col.map((sensor) => (
              <SensorCard key={sensor.id} sensor={sensor} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── 메인 뷰 ──────────────────────────────────────────────────────────────────
export default function PerceivedTemperatureView({ plantFilter }: { plantFilter?: PlantFactoryId }) {
  const visibleFactories = plantFilter
    ? FACTORIES.filter((f) => f.id === plantFilter)
    : FACTORIES;
  const initialPositions = Object.fromEntries(
    visibleFactories.map((f) => [f.id, { x: f.x, y: f.y }])
  );

  const [positions, setPositions] =
    useState<Record<string, { x: number; y: number }>>(initialPositions);
  const [editMode, setEditMode] = useState(false);
  const dragging = useRef<{
    id: string;
    startMouseX: number;
    startMouseY: number;
    startX: number;
    startY: number;
  } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDragStart = useCallback(
    (id: string, e: React.MouseEvent) => {
      e.preventDefault();
      const pos = positions[id];
      if (!pos) return;
      dragging.current = {
        id,
        startMouseX: e.clientX,
        startMouseY: e.clientY,
        startX: pos.x,
        startY: pos.y,
      };
    },
    [positions]
  );

  useEffect(() => {
    if (!editMode) return;

    const onMove = (e: MouseEvent) => {
      const draggingState = dragging.current;
      if (!draggingState || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const dx = ((e.clientX - draggingState.startMouseX) / rect.width) * 100;
      const dy = ((e.clientY - draggingState.startMouseY) / rect.height) * 100;
      const newX = Math.max(0, Math.min(92, draggingState.startX + dx));
      const newY = Math.max(0, Math.min(88, draggingState.startY + dy));
      const draggingId = draggingState.id;

      setPositions((prev) => ({
        ...prev,
        [draggingId]: { x: newX, y: newY },
      }));
    };

    const onUp = () => {
      dragging.current = null;
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [editMode]);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#0a1929',
      }}
    >
      {/* 상단 바 */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 12px',
          backgroundColor: 'rgba(5,15,35,0.95)',
          borderBottom: '1px solid rgba(130,185,235,0.15)',
          flexShrink: 0,
          zIndex: 20,
        }}
      >
        <span style={{ fontSize: 13, fontWeight: 700, color: '#e2e8f0' }}>
          체감온도 실시간 현황
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {/* 범례 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {[
              { color: 'rgba(10,25,50,0.88)', border: 'rgba(255,255,255,0.15)', label: '정상' },
              { color: 'rgba(10,25,50,0.88)', border: '#22c55e', label: '주목' },
              { color: 'rgba(146,64,14,0.9)', border: '#b45309', label: '통신오류' },
              { color: 'rgba(127,29,29,0.9)', border: '#dc2626', label: '체감온도 경고' },
            ].map((l) => (
              <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 2,
                    backgroundColor: l.color,
                    border: `1.5px solid ${l.border}`,
                  }}
                />
                <span style={{ fontSize: 10, color: '#94a3b8' }}>{l.label}</span>
              </div>
            ))}
          </div>

          {/* 위치 편집 토글 */}
          <button
            onClick={() => setEditMode((v) => !v)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              padding: '5px 10px',
              borderRadius: 6,
              border: editMode ? '1px solid #60a5fa' : '1px solid rgba(255,255,255,0.2)',
              backgroundColor: editMode ? 'rgba(96,165,250,0.2)' : 'rgba(255,255,255,0.06)',
              color: editMode ? '#60a5fa' : '#94a3b8',
              fontSize: 11,
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
          >
            {editMode ? <Check size={12} /> : <Move size={12} />}
            {editMode ? '편집 완료' : '위치 편집'}
          </button>
        </div>
      </div>

      {/* 지도 + 카드 오버레이 */}
      <div
        ref={containerRef}
        style={{ position: 'relative', flex: 1, minHeight: 0, overflow: 'hidden' }}
      >
        {/* 제조공장 배경 이미지 */}
        <picture style={{ display: 'block', width: '100%', height: '100%' }}>
          <source srcSet="/factory-site-map-pc.avif" type="image/avif" />
          <img
            src="/factory-site-map-pc.webp"
            alt="제조공장 전경"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            draggable={false}
          />
        </picture>

        {/* 어두운 오버레이 (가독성) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(0,10,25,0.35)',
            pointerEvents: 'none',
          }}
        />

        {/* 편집 모드 안내 */}
        {editMode && (
          <div
            style={{
              position: 'absolute',
              top: 10,
              left: '50%',
              transform: 'translateX(-50%)',
              backgroundColor: 'rgba(96,165,250,0.2)',
              border: '1px solid #60a5fa',
              borderRadius: 6,
              padding: '5px 12px',
              fontSize: 11,
              color: '#93c5fd',
              pointerEvents: 'none',
              zIndex: 30,
              whiteSpace: 'nowrap',
            }}
          >
            공장 헤더를 드래그해서 위치를 조정하세요 — 괄호 안 숫자가 현재 좌표(x%, y%)입니다
          </div>
        )}

        {/* 공장별 센서 그룹 */}
        {visibleFactories.map((factory) => (
          <FactoryGroup
            key={factory.id}
            factory={factory}
            pos={positions[factory.id]}
            editMode={editMode}
            onDragStart={handleDragStart}
          />
        ))}
      </div>
    </div>
  );
}
