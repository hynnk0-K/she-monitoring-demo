'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  X,
  Wind,
  Droplets,
  Trash2,
  FlaskConical,
  Zap,
  Cloud,
  Flame,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  XCircle,
} from 'lucide-react';
import type { Location } from '@/entities/location/model/types';

// ─── 카테고리 설정 ────────────────────────────────────────────────────────────
const CATEGORY_CONFIG = {
  air: {
    label: '대기질',
    Icon: Wind,
    color: '#3b82f6',
    bgColor: 'rgba(59,130,246,0.15)',
    navPath: '/workplace/site5/environment/electricity',
    navLabel: '적산전력량 도면',
  },
  water: {
    label: '수질',
    Icon: Droplets,
    color: '#06b6d4',
    bgColor: 'rgba(6,182,212,0.15)',
    navPath: null,
    navLabel: null,
  },
  waste: {
    label: '폐기물',
    Icon: Trash2,
    color: '#f97316',
    bgColor: 'rgba(249,115,22,0.15)',
    navPath: null,
    navLabel: null,
  },
  chemical: {
    label: '화학물질',
    Icon: FlaskConical,
    color: '#a855f7',
    bgColor: 'rgba(168,85,247,0.15)',
    navPath: null,
    navLabel: null,
  },
  energy: {
    label: '에너지',
    Icon: Zap,
    color: '#84cc16',
    bgColor: 'rgba(132,204,22,0.15)',
    navPath: null,
    navLabel: null,
  },
  weather: {
    label: '기상',
    Icon: Cloud,
    color: '#7dd3fc',
    bgColor: 'rgba(125,211,252,0.15)',
    navPath: null,
    navLabel: null,
  },
  fire: {
    label: '화재/안전',
    Icon: Flame,
    color: '#ef4444',
    bgColor: 'rgba(239,68,68,0.15)',
    navPath: '/workplace/site5/safety',
    navLabel: '화재 도면',
  },
} as const;

type Category = keyof typeof CATEGORY_CONFIG;

interface EnvSensor {
  id: string;
  category: Category;
  label: string;
  x: number; // SVG viewport %
  y: number;
  status: 'normal' | 'warning' | 'danger';
  value: string;
}

// ─── 센서 데이터 (모의) ───────────────────────────────────────────────────────
const SENSORS: EnvSensor[] = [
  // 대기질
  { id: 's1', category: 'air', label: '변압기 #1', x: 18, y: 42, status: 'warning', value: '1,245 kWh' },
  { id: 's2', category: 'air', label: '변압기 #2', x: 40, y: 38, status: 'danger', value: '1,580 kWh' },
  { id: 's3', category: 'air', label: '배전반 C-1', x: 62, y: 42, status: 'warning', value: '1,350 kWh' },
  { id: 's4', category: 'air', label: '주 수전설비', x: 24, y: 54, status: 'danger', value: '2,100 kWh' },
  // 수질
  { id: 's5', category: 'water', label: '폐수처리', x: 13, y: 78, status: 'normal', value: 'BOD 8.2 mg/L' },
  { id: 's6', category: 'water', label: '냉각수', x: 47, y: 50, status: 'normal', value: '22.4 °C' },
  // 폐기물
  { id: 's7', category: 'waste', label: '폐기물 보관소', x: 34, y: 77, status: 'normal', value: '정상' },
  // 화학물질
  { id: 's8', category: 'chemical', label: '도장 용제', x: 62, y: 52, status: 'normal', value: '정상' },
  { id: 's9', category: 'chemical', label: '세정제 탱크', x: 57, y: 62, status: 'warning', value: '잔량 주의' },
  // 에너지
  { id: 's10', category: 'energy', label: '에너지 계측', x: 54, y: 79, status: 'normal', value: '정상' },
  // 기상
  { id: 's11', category: 'weather', label: '기상 관측소', x: 8, y: 16, status: 'normal', value: '맑음 23°C' },
  { id: 's12', category: 'weather', label: '작업환경 측정', x: 50, y: 16, status: 'normal', value: 'PM2.5 12㎍' },
  // 화재/안전
  { id: 's13', category: 'fire', label: '화재감지 A구역', x: 21, y: 26, status: 'normal', value: '정상' },
  { id: 's14', category: 'fire', label: '화재감지 B구역', x: 42, y: 24, status: 'normal', value: '정상' },
  { id: 's15', category: 'fire', label: '화재감지 C구역', x: 64, y: 26, status: 'normal', value: '정상' },
];

const STATUS_COLOR: Record<EnvSensor['status'], string> = {
  normal: '#22c55e',
  warning: '#f59e0b',
  danger: '#ef4444',
};

// ─── 공장 항공뷰 SVG ──────────────────────────────────────────────────────────
function FactoryAerialSvg() {
  return (
    <svg
      viewBox="0 0 720 400"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      {/* 배경 (위성사진 느낌) */}
      <rect width="720" height="400" fill="#0d1b2a" />

      {/* 도로 */}
      <rect x="0" y="250" width="720" height="28" fill="#16324f" opacity="0.8" />
      <rect x="548" y="0" width="24" height="250" fill="#16324f" opacity="0.8" />
      <rect x="56" y="0" width="16" height="250" fill="#16324f" opacity="0.6" />

      {/* 주차장 */}
      <rect x="574" y="20" width="130" height="228" rx="3" fill="#1a3a52" stroke="#2a5577" strokeWidth="1" />
      <text x="639" y="130" fill="#4a7a9a" fontSize="11" textAnchor="middle" fontFamily="system-ui">주차장</text>
      {[40, 64, 88, 112, 136, 160, 184, 208].map((y) => (
        <line key={y} x1="574" y1={y} x2="704" y2={y} stroke="#2a5577" strokeWidth="0.5" />
      ))}

      {/* ── 메인 생산 동 ── */}
      {/* 외벽 */}
      <rect x="72" y="30" width="468" height="200" rx="4"
        fill="rgba(180,215,245,0.18)" stroke="rgba(130,185,235,0.7)" strokeWidth="1.5" />

      {/* A구역 프레스동 */}
      <rect x="72" y="30" width="160" height="200" rx="4"
        fill="rgba(150,200,240,0.12)" stroke="rgba(120,180,230,0.5)" strokeWidth="1" />
      <text x="152" y="145" fill="rgba(200,230,255,0.45)" fontSize="12" textAnchor="middle" fontFamily="system-ui" fontWeight="600">A구역</text>
      <text x="152" y="162" fill="rgba(200,230,255,0.35)" fontSize="10" textAnchor="middle" fontFamily="system-ui">프레스동</text>

      {/* B구역 차체동 */}
      <rect x="232" y="30" width="160" height="200"
        fill="rgba(150,200,240,0.10)" stroke="rgba(120,180,230,0.4)" strokeWidth="0.8" />
      <text x="312" y="145" fill="rgba(200,230,255,0.45)" fontSize="12" textAnchor="middle" fontFamily="system-ui" fontWeight="600">B구역</text>
      <text x="312" y="162" fill="rgba(200,230,255,0.35)" fontSize="10" textAnchor="middle" fontFamily="system-ui">차체동</text>

      {/* C구역 도장동 */}
      <rect x="392" y="30" width="148" height="200" rx="4"
        fill="rgba(150,200,240,0.12)" stroke="rgba(120,180,230,0.5)" strokeWidth="1" />
      <text x="466" y="145" fill="rgba(200,230,255,0.45)" fontSize="12" textAnchor="middle" fontFamily="system-ui" fontWeight="600">C구역</text>
      <text x="466" y="162" fill="rgba(200,230,255,0.35)" fontSize="10" textAnchor="middle" fontFamily="system-ui">도장동</text>

      {/* ── 하단 부속 건물들 ── */}
      {/* 폐수처리시설 */}
      <rect x="72" y="278" width="120" height="100" rx="3"
        fill="rgba(6,182,212,0.1)" stroke="rgba(6,182,212,0.4)" strokeWidth="1" />
      <text x="132" y="340" fill="rgba(6,182,212,0.6)" fontSize="9" textAnchor="middle" fontFamily="system-ui">폐수처리</text>

      {/* 폐기물 보관소 */}
      <rect x="208" y="278" width="100" height="90" rx="3"
        fill="rgba(249,115,22,0.1)" stroke="rgba(249,115,22,0.35)" strokeWidth="1" />
      <text x="258" y="336" fill="rgba(249,115,22,0.6)" fontSize="9" textAnchor="middle" fontFamily="system-ui">폐기물</text>

      {/* 에너지/유틸리티동 */}
      <rect x="324" y="278" width="140" height="90" rx="3"
        fill="rgba(132,204,22,0.1)" stroke="rgba(132,204,22,0.35)" strokeWidth="1" />
      <text x="394" y="336" fill="rgba(132,204,22,0.6)" fontSize="9" textAnchor="middle" fontFamily="system-ui">에너지/유틸리티</text>

      {/* 관리동 */}
      <rect x="480" y="278" width="120" height="90" rx="3"
        fill="rgba(180,215,245,0.1)" stroke="rgba(130,185,235,0.4)" strokeWidth="1" />
      <text x="540" y="336" fill="rgba(180,215,245,0.45)" fontSize="9" textAnchor="middle" fontFamily="system-ui">관리동</text>

      {/* 지붕 디테일 (창문/환풍구 패턴) */}
      {[100, 140, 180].map((x) => (
        <rect key={x} x={x} y="35" width="30" height="8" rx="1" fill="rgba(100,160,220,0.2)" />
      ))}
      {[260, 300, 340].map((x) => (
        <rect key={x} x={x} y="35" width="30" height="8" rx="1" fill="rgba(100,160,220,0.2)" />
      ))}
      {[420, 460, 500].map((x) => (
        <rect key={x} x={x} y="35" width="28" height="8" rx="1" fill="rgba(100,160,220,0.2)" />
      ))}

      {/* 입구 게이트 */}
      <rect x="130" y="228" width="40" height="24" rx="2" fill="rgba(180,215,245,0.25)" stroke="rgba(130,185,235,0.6)" strokeWidth="1" />
      <rect x="290" y="228" width="40" height="24" rx="2" fill="rgba(180,215,245,0.25)" stroke="rgba(130,185,235,0.6)" strokeWidth="1" />
      <rect x="440" y="228" width="40" height="24" rx="2" fill="rgba(180,215,245,0.25)" stroke="rgba(130,185,235,0.6)" strokeWidth="1" />

      {/* 나침반 */}
      <circle cx="690" cy="370" r="14" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
      <text x="690" y="364" fill="rgba(255,255,255,0.6)" fontSize="8" textAnchor="middle" fontFamily="system-ui" fontWeight="bold">N</text>
      <line x1="690" y1="358" x2="690" y2="354" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
    </svg>
  );
}

// ─── 센서 마커 컴포넌트 ───────────────────────────────────────────────────────
interface SensorMarkerProps {
  sensor: EnvSensor;
  isSelected: boolean;
  onClick: (id: string) => void;
}

function SensorMarker({ sensor, isSelected, onClick }: SensorMarkerProps) {
  const cfg = CATEGORY_CONFIG[sensor.category];
  const { Icon } = cfg;
  const statusColor = STATUS_COLOR[sensor.status];

  return (
    <div
      onClick={() => onClick(sensor.id)}
      title={`${sensor.label}: ${sensor.value}`}
      style={{
        position: 'absolute',
        left: `${sensor.x}%`,
        top: `${sensor.y}%`,
        transform: 'translate(-50%, -50%)',
        cursor: 'pointer',
        zIndex: isSelected ? 10 : 3,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
      }}
    >
      {/* 마커 아이콘 원 */}
      <div
        style={{
          width: 30,
          height: 30,
          borderRadius: '50%',
          backgroundColor: cfg.bgColor,
          border: `2px solid ${isSelected ? cfg.color : statusColor}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: isSelected
            ? `0 0 0 3px ${cfg.color}40, 0 2px 8px rgba(0,0,0,0.5)`
            : `0 0 0 2px ${statusColor}60, 0 2px 6px rgba(0,0,0,0.4)`,
          transition: 'all 0.2s ease',
          backdropFilter: 'blur(4px)',
        }}
      >
        <Icon size={14} color={isSelected ? cfg.color : statusColor} />
      </div>

      {/* 상태 도트 */}
      <div
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          backgroundColor: statusColor,
          boxShadow: `0 0 4px ${statusColor}`,
        }}
      />
    </div>
  );
}

// ─── 툴팁 컴포넌트 ─────────────────────────────────────────────────────────────
function SensorTooltip({ sensor }: { sensor: EnvSensor | null }) {
  if (!sensor) return null;
  const cfg = CATEGORY_CONFIG[sensor.category];
  const { Icon } = cfg;
  const StatusIcon =
    sensor.status === 'normal' ? CheckCircle2 : sensor.status === 'warning' ? AlertTriangle : XCircle;

  const statusLabel = sensor.status === 'normal' ? '정상' : sensor.status === 'warning' ? '주의' : '위험';

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 12,
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: 'rgba(10,20,35,0.95)',
        border: `1px solid ${cfg.color}50`,
        borderRadius: 8,
        padding: '10px 14px',
        minWidth: 180,
        zIndex: 20,
        boxShadow: `0 4px 24px rgba(0,0,0,0.6), 0 0 0 1px ${cfg.color}30`,
        backdropFilter: 'blur(8px)',
        pointerEvents: 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
        <Icon size={13} color={cfg.color} />
        <span style={{ fontSize: 11, color: cfg.color, fontWeight: 600 }}>{cfg.label}</span>
        <div style={{ flex: 1 }} />
        <StatusIcon
          size={13}
          color={STATUS_COLOR[sensor.status]}
        />
        <span style={{ fontSize: 11, color: STATUS_COLOR[sensor.status], fontWeight: 600 }}>
          {statusLabel}
        </span>
      </div>
      <div style={{ fontSize: 13, color: '#e2e8f0', fontWeight: 600, marginBottom: 2 }}>
        {sensor.label}
      </div>
      <div style={{ fontSize: 12, color: '#94a3b8' }}>{sensor.value}</div>
    </div>
  );
}

// ─── 카테고리 카드 ─────────────────────────────────────────────────────────────
function CategoryCard({
  category,
  sensors,
  onNavigate,
}: {
  category: Category;
  sensors: EnvSensor[];
  onNavigate: (path: string) => void;
}) {
  const cfg = CATEGORY_CONFIG[category];
  const { Icon } = cfg;
  const dangerCount = sensors.filter((s) => s.status === 'danger').length;
  const warningCount = sensors.filter((s) => s.status === 'warning').length;
  const normalCount = sensors.filter((s) => s.status === 'normal').length;

  return (
    <div
      style={{
        backgroundColor: 'rgba(15,30,50,0.8)',
        border: `1px solid ${cfg.color}30`,
        borderRadius: 10,
        padding: '12px 14px',
        minWidth: 140,
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      {/* 헤더 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: 6,
            backgroundColor: cfg.bgColor,
            border: `1px solid ${cfg.color}50`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon size={14} color={cfg.color} />
        </div>
        <span style={{ fontSize: 12, color: '#e2e8f0', fontWeight: 600 }}>{cfg.label}</span>
      </div>

      {/* 센서 수 & 상태 */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 10, color: '#94a3b8' }}>총 {sensors.length}개</span>
        {dangerCount > 0 && (
          <span style={{ fontSize: 10, color: STATUS_COLOR.danger, fontWeight: 700 }}>
            위험 {dangerCount}
          </span>
        )}
        {warningCount > 0 && (
          <span style={{ fontSize: 10, color: STATUS_COLOR.warning, fontWeight: 700 }}>
            경고 {warningCount}
          </span>
        )}
        {dangerCount === 0 && warningCount === 0 && (
          <span style={{ fontSize: 10, color: STATUS_COLOR.normal }}>전체 정상</span>
        )}
      </div>

      {/* 도면 보기 버튼 */}
      {cfg.navPath ? (
        <button
          onClick={() => onNavigate(cfg.navPath!)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            backgroundColor: `${cfg.color}20`,
            border: `1px solid ${cfg.color}50`,
            borderRadius: 6,
            padding: '5px 8px',
            cursor: 'pointer',
            color: cfg.color,
            fontSize: 11,
            fontWeight: 600,
            transition: 'all 0.15s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = `${cfg.color}35`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = `${cfg.color}20`;
          }}
        >
          {cfg.navLabel}
          <ChevronRight size={12} />
        </button>
      ) : (
        <div
          style={{
            fontSize: 10,
            color: '#4a5568',
            padding: '5px 0',
          }}
        >
          도면 준비중
        </div>
      )}
    </div>
  );
}

// ─── 메인 모달 ────────────────────────────────────────────────────────────────
interface FactoryEnvironmentOverviewModalProps {
  location: Location;
  onClose: () => void;
}

export default function FactoryEnvironmentOverviewModal({
  location,
  onClose,
}: FactoryEnvironmentOverviewModalProps) {
  const router = useRouter();
  const [selectedSensorId, setSelectedSensorId] = useState<string | null>(null);

  const selectedSensor = SENSORS.find((s) => s.id === selectedSensorId) ?? null;

  const totalNormal = SENSORS.filter((s) => s.status === 'normal').length;
  const totalWarning = SENSORS.filter((s) => s.status === 'warning').length;
  const totalDanger = SENSORS.filter((s) => s.status === 'danger').length;

  const sensorsByCategory = (cat: Category) => SENSORS.filter((s) => s.category === cat);

  const handleNavigate = (path: string) => {
    onClose();
    router.push(path);
  };

  const handleMarkerClick = (id: string) => {
    setSelectedSensorId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* 반투명 배경 */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.6)',
          zIndex: 1000,
          backdropFilter: 'blur(2px)',
        }}
      />

      {/* 모달 컨테이너 */}
      <div
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(920px, 95vw)',
          maxHeight: '88vh',
          backgroundColor: '#0a1929',
          borderRadius: 16,
          border: '1px solid rgba(130,185,235,0.25)',
          boxShadow: '0 24px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(130,185,235,0.1)',
          zIndex: 1001,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── 헤더 ── */}
        <div
          style={{
            padding: '16px 20px',
            background: 'linear-gradient(135deg, #0f3460 0%, #1a2a4a 100%)',
            borderBottom: '1px solid rgba(130,185,235,0.2)',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            flexShrink: 0,
          }}
        >
          {/* 공장명 */}
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#e2e8f0' }}>
              {location.nameKo || location.name}
            </div>
            <div style={{ fontSize: 12, color: '#7dd3fc', marginTop: 2 }}>
              환경 센서 전체 현황 — 실시간 모니터링
            </div>
          </div>

          {/* 상태 요약 */}
          <div style={{ display: 'flex', gap: 10 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                backgroundColor: 'rgba(34,197,94,0.15)',
                border: '1px solid rgba(34,197,94,0.35)',
                borderRadius: 8,
                padding: '5px 10px',
              }}
            >
              <CheckCircle2 size={14} color="#22c55e" />
              <span style={{ fontSize: 13, color: '#22c55e', fontWeight: 700 }}>{totalNormal}</span>
              <span style={{ fontSize: 11, color: '#86efac' }}>정상</span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                backgroundColor: 'rgba(245,158,11,0.15)',
                border: '1px solid rgba(245,158,11,0.35)',
                borderRadius: 8,
                padding: '5px 10px',
              }}
            >
              <AlertTriangle size={14} color="#f59e0b" />
              <span style={{ fontSize: 13, color: '#f59e0b', fontWeight: 700 }}>{totalWarning}</span>
              <span style={{ fontSize: 11, color: '#fcd34d' }}>경고</span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                backgroundColor: 'rgba(239,68,68,0.15)',
                border: '1px solid rgba(239,68,68,0.35)',
                borderRadius: 8,
                padding: '5px 10px',
              }}
            >
              <XCircle size={14} color="#ef4444" />
              <span style={{ fontSize: 13, color: '#ef4444', fontWeight: 700 }}>{totalDanger}</span>
              <span style={{ fontSize: 11, color: '#fca5a5' }}>위험</span>
            </div>
          </div>

          {/* 닫기 버튼 */}
          <button
            onClick={onClose}
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              backgroundColor: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              transition: 'background-color 0.15s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.18)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)';
            }}
          >
            <X size={16} color="#94a3b8" />
          </button>
        </div>

        {/* ── 항공뷰 지도 ── */}
        <div
          style={{
            position: 'relative',
            flex: 1,
            minHeight: 0,
            overflow: 'hidden',
          }}
        >
          {/* SVG 배경 */}
          <div style={{ width: '100%', height: '100%' }}>
            <FactoryAerialSvg />
          </div>

          {/* 센서 마커 오버레이 */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
            }}
          >
            {SENSORS.map((sensor) => (
              <SensorMarker
                key={sensor.id}
                sensor={sensor}
                isSelected={selectedSensorId === sensor.id}
                onClick={handleMarkerClick}
              />
            ))}
          </div>

          {/* 선택된 센서 툴팁 */}
          {selectedSensor && (
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
              <SensorTooltip sensor={selectedSensor} />
            </div>
          )}

          {/* 지도 안내 텍스트 */}
          <div
            style={{
              position: 'absolute',
              top: 10,
              left: 10,
              fontSize: 10,
              color: 'rgba(148,163,184,0.7)',
              backgroundColor: 'rgba(0,0,0,0.4)',
              borderRadius: 4,
              padding: '3px 7px',
              backdropFilter: 'blur(4px)',
            }}
          >
            마커를 클릭하면 상세 정보를 볼 수 있습니다
          </div>
        </div>

        {/* ── 카테고리 카드 & 범례 ── */}
        <div
          style={{
            padding: '14px 16px',
            borderTop: '1px solid rgba(130,185,235,0.15)',
            backgroundColor: 'rgba(5,15,30,0.9)',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: 10,
              overflowX: 'auto',
              paddingBottom: 4,
            }}
          >
            {(Object.keys(CATEGORY_CONFIG) as Category[]).map((cat) => (
              <CategoryCard
                key={cat}
                category={cat}
                sensors={sensorsByCategory(cat)}
                onNavigate={handleNavigate}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
