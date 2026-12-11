'use client';

import React from 'react';
import { CloudSun, Droplets, Thermometer, Wind, ChevronRight, Compass } from 'lucide-react';
import type { Location } from '@/entities/location/model/types';
import {
  getPlantCategoryStatuses,
  getWorstStatus,
  getStatusColor,
  getStatusLabel,
  PLANT_CATEGORY_CONFIG,
  type PlantCategoryStatus,
} from '@/entities/monitoring/model/siteMonitoring';
import {
  getPlantTelemetry,
  type TelemetryRow,
} from '@/entities/monitoring/model/sitePlantTelemetry';
import { SITE5_ENVIRONMENT_EQUIPMENT } from '@/entities/monitoring/model/site5EnvironmentEquipment';
import {
  SITE_FACTORY_CATEGORY_HIGHLIGHTS,
  SITE_PLANT_DETAIL_SUMMARY,
} from '@/entities/monitoring/model/siteFactoryDetailSummary';
import { fetchCurrentWeatherFromOpenMeteo } from '@/shared/lib/openMeteoWeather';

interface SiteMonitoringPanelProps {
  detailLocation: Location | null;
  isSiteFactoryView: boolean;
  sitePlants: Location[];
  defaultFactoryName: string;
  onSelectPlant: (plant: Location) => void;
  onCloseDetail: () => void;
  onCollapse: () => void;
}

interface WeatherSnapshot {
  condition: string;
  temperatureC: number;
  humidityPercent: number;
  windSpeedMps: number;
  feelsLikeC: number;
  observedAt: string;
}

function getFactoryWeather(factoryName: string): WeatherSnapshot {
  const seed = factoryName.length;
  return {
    condition: '맑음',
    temperatureC: 27 + (seed % 3),
    humidityPercent: 58 + (seed % 7),
    windSpeedMps: Number((1.6 + (seed % 4) * 0.3).toFixed(1)),
    feelsLikeC: 29 + (seed % 2),
    observedAt: '2026-04-29 11:00',
  };
}

function weatherCodeToLabel(code: number): string {
  if (code === 0) return '맑음';
  if ([1, 2].includes(code)) return '대체로 맑음';
  if (code === 3) return '흐림';
  if ([45, 48].includes(code)) return '안개';
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return '비';
  if ([71, 73, 75, 85, 86].includes(code)) return '눈';
  if ([95, 96, 99].includes(code)) return '뇌우';
  return '관측중';
}

function FactoryWeatherCard({ factoryName }: { factoryName: string }) {
  const [weather, setWeather] = React.useState<WeatherSnapshot>(() =>
    getFactoryWeather(factoryName)
  );

  React.useEffect(() => {
    let cancelled = false;
    const fallback = getFactoryWeather(factoryName);

    fetchCurrentWeatherFromOpenMeteo(factoryName)
      .then((data) => {
        if (cancelled) return;
        if (!data.ok) {
          setWeather(fallback);
          return;
        }
        const { current } = data;
        setWeather({
          condition: weatherCodeToLabel(Number(current.weatherCode ?? 0)),
          temperatureC: Number(current.temperatureC ?? fallback.temperatureC),
          humidityPercent: Number(current.humidityPercent ?? fallback.humidityPercent),
          windSpeedMps: Number(current.windSpeedMps ?? fallback.windSpeedMps),
          feelsLikeC: Number(current.feelsLikeC ?? fallback.feelsLikeC),
          observedAt:
            typeof current.observedAt === 'string'
              ? current.observedAt.replace('T', ' ').slice(0, 16)
              : fallback.observedAt,
        });
      })
      .catch(() => {
        if (!cancelled) setWeather(fallback);
      });

    return () => {
      cancelled = true;
    };
  }, [factoryName]);

  return (
    <div
      style={{
        padding: '8px 10px',
        borderRadius: 8,
        border: '1px solid rgba(80, 120, 170, 0.55)',
        backgroundColor: '#34436f',
      }}
    >
      <div style={{ display: 'flex', gap: 10, alignItems: 'stretch' }}>
        <div
          style={{
            width: 112,
            minWidth: 112,
            borderRight: '1px solid rgba(125, 211, 252, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            paddingRight: 10,
          }}
        >
          <div
            style={{
              width: 86,
              height: 86,
              borderRadius: '50%',
              border: '2px solid #2dd4bf',
              boxShadow: 'inset 0 0 0 4px rgba(45, 212, 191, 0.2)',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#93c5fd',
            }}
          >
            <div
              style={{
                position: 'absolute',
                width: 2,
                height: 30,
                backgroundColor: '#22d3ee',
                borderRadius: 2,
                transform: `rotate(${(weather.windSpeedMps % 6) * 30 - 90}deg) translateY(-12px)`,
                transformOrigin: 'center 24px',
              }}
            />
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                backgroundColor: '#22d3ee',
                boxShadow: '0 0 8px rgba(34, 211, 238, 0.7)',
              }}
            />
            <span style={{ position: 'absolute', top: 4, fontSize: 8, color: '#cbd5e1' }}>N</span>
            <span style={{ position: 'absolute', right: 4, fontSize: 8, color: '#cbd5e1' }}>E</span>
            <span style={{ position: 'absolute', bottom: 4, fontSize: 8, color: '#cbd5e1' }}>
              S
            </span>
            <span style={{ position: 'absolute', left: 4, fontSize: 8, color: '#cbd5e1' }}>W</span>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 10, color: '#9fb2db', fontWeight: 700 }}>{factoryName}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#7dd3fc' }}>
              <CloudSun size={12} />
              <span style={{ fontSize: 10 }}>{weather.condition}</span>
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              color: '#f8fafc',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <Thermometer size={13} color="#fda4af" />
              <span style={{ fontSize: 30, lineHeight: 1, fontWeight: 500 }}>
                {weather.temperatureC.toFixed(1)}
              </span>
            </div>
            <span style={{ fontSize: 16, color: '#cbd5e1' }}>°C</span>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              color: '#e2e8f0',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Droplets size={12} color="#38bdf8" />
              <span style={{ fontSize: 11 }}>{weather.humidityPercent.toFixed(1)} %</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Wind size={12} color="#93c5fd" />
              <span style={{ fontSize: 11 }}>{weather.windSpeedMps.toFixed(1)} m/s</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Compass size={12} color="#60a5fa" />
              <span style={{ fontSize: 11 }}>체감 {weather.feelsLikeC.toFixed(1)}°C</span>
            </div>
          </div>
        </div>
      </div>
      <div style={{ marginTop: 8, fontSize: 10, color: '#a7b4d0' }}>관측 {weather.observedAt}</div>
    </div>
  );
}

function CategoryDetailCard({ cat }: { cat: PlantCategoryStatus }) {
  const cfg = PLANT_CATEGORY_CONFIG[cat.category];
  const color = getStatusColor(cat.status);
  return (
    <div
      style={{
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 8,
        padding: '8px 10px',
        backgroundColor: 'rgba(15, 23, 42, 0.6)',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}
    >
      <cfg.Icon size={18} color={cfg.color} />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: '#e2e8f0' }}>{cfg.label}</div>
        <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>{cat.detail}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: color,
            boxShadow: cat.status !== 'normal' ? `0 0 6px ${color}` : undefined,
          }}
        />
        <span style={{ fontSize: 12, color, fontWeight: 700 }}>{getStatusLabel(cat.status)}</span>
      </div>
    </div>
  );
}

function TelemetryTable({ rows }: { rows: TelemetryRow[] }) {
  return (
    <div
      style={{
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 8,
        overflow: 'hidden',
        backgroundColor: 'rgba(15, 23, 42, 0.55)',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0,1fr) minmax(0,0.75fr) minmax(0,0.65fr) 52px',
          gap: 0,
          padding: '6px 8px',
          fontSize: 10,
          fontWeight: 700,
          color: '#94a3b8',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <span>설비·포인트</span>
        <span>필드</span>
        <span>값</span>
        <span style={{ textAlign: 'right' }}>시각</span>
      </div>
      <div style={{ maxHeight: 220, overflowY: 'auto' }}>
        {rows.map((row) => (
          <div
            key={row.id}
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0,1fr) minmax(0,0.75fr) minmax(0,0.65fr) 52px',
              gap: 0,
              padding: '6px 8px',
              fontSize: 10,
              color: '#e2e8f0',
              borderBottom: '1px solid rgba(255,255,255,0.05)',
              alignItems: 'center',
            }}
          >
            <span
              style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
              title={row.deviceLabel}
            >
              {row.deviceLabel}
            </span>
            <span
              style={{ color: '#7dd3fc', overflow: 'hidden', textOverflow: 'ellipsis' }}
              title={row.field}
            >
              {row.field}
            </span>
            <span
              style={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis' }}
              title={row.value}
            >
              {row.value}
            </span>
            <span style={{ textAlign: 'right', color: '#64748b' }}>{row.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Site5EnvironmentEquipmentTable() {
  return (
    <div
      style={{
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 8,
        overflow: 'hidden',
        backgroundColor: 'rgba(15, 23, 42, 0.55)',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0,1fr) 62px 70px minmax(0,0.9fr) 44px',
          padding: '6px 8px',
          fontSize: 10,
          fontWeight: 700,
          color: '#94a3b8',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          gap: 6,
        }}
      >
        <span>환경 카테고리</span>
        <span style={{ textAlign: 'right' }}>설비수</span>
        <span style={{ textAlign: 'right' }}>포인트</span>
        <span>최근값</span>
        <span style={{ textAlign: 'right' }}>상태</span>
      </div>
      <div style={{ maxHeight: 240, overflowY: 'auto' }}>
        {SITE5_ENVIRONMENT_EQUIPMENT.map((item) => {
          const color = getStatusColor(
            item.status === 'critical'
              ? 'critical'
              : item.status === 'warning'
                ? 'warning'
                : 'normal'
          );
          const label =
            item.status === 'critical' ? '위험' : item.status === 'warning' ? '주의' : '정상';
          return (
            <div key={item.category}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0,1fr) 62px 70px minmax(0,0.9fr) 44px',
                  padding: '6px 8px',
                  fontSize: 10,
                  color: '#e2e8f0',
                  borderBottom: item.warningCount && item.warningText ? 'none' : '1px solid rgba(255,255,255,0.05)',
                  gap: 6,
                  alignItems: 'center',
                }}
              >
                <span style={{ fontWeight: 600 }}>{item.category}</span>
                <span style={{ textAlign: 'right' }}>{item.equipmentCount}</span>
                <span style={{ textAlign: 'right' }}>{item.collectingPoints}</span>
                <span
                  style={{
                    color: '#7dd3fc',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                  title={item.latestValue}
                >
                  {item.latestValue}
                </span>
                <span style={{ textAlign: 'right', color, fontWeight: 700 }}>{label}</span>
              </div>
              {item.warningCount && item.warningText && (
                <div
                  style={{
                    padding: '0 8px 6px 8px',
                    fontSize: 9,
                    color: '#fcd34d',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                  }}
                  title={`경고 ${item.warningCount}건: ${item.warningText}`}
                >
                  경고 {item.warningCount}건: {item.warningText}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Site5EnvironmentSummaryCards() {
  const tempEquipmentCount =
    SITE5_ENVIRONMENT_EQUIPMENT.find((i) => i.category === '체감온도')?.equipmentCount ?? 0;
  const groupCounts = {
    '수질/수자원': SITE5_ENVIRONMENT_EQUIPMENT.filter((i) => i.menuGroup === '수질/수자원'),
    가스: SITE5_ENVIRONMENT_EQUIPMENT.filter((i) => i.menuGroup === '가스'),
  };

  const cards = [
    (() => {
      const item = SITE5_ENVIRONMENT_EQUIPMENT.find((i) => i.category === '대기질');
      if (!item) return null;
      return {
        category: item.category,
        equipmentCount: item.equipmentCount,
        status: item.status,
        warningText: item.warningText,
        recentValue: item.latestValue,
      };
    })(),
    {
      category: '수질/수자원',
      equipmentCount: groupCounts['수질/수자원'].reduce((a, b) => a + b.equipmentCount, 0),
      status: groupCounts['수질/수자원'].some((i) => i.status === 'warning')
        ? 'warning'
        : ('normal' as const),
      warningText: groupCounts['수질/수자원'].find((i) => i.warningText)?.warningText,
      recentValue:
        groupCounts['수질/수자원'].find((i) => i.status !== 'normal')?.latestValue ??
        groupCounts['수질/수자원'][0]?.latestValue,
    },
    {
      category: '가스',
      equipmentCount: groupCounts.가스.reduce((a, b) => a + b.equipmentCount, 0),
      status: groupCounts.가스.some((i) => i.status === 'warning')
        ? 'warning'
        : ('normal' as const),
      warningText: groupCounts.가스.find((i) => i.warningText)?.warningText,
      recentValue: groupCounts.가스[0]?.latestValue,
    },
    (() => {
      const item = SITE5_ENVIRONMENT_EQUIPMENT.find((i) => i.category === 'LNG유량계');
      if (!item) return null;
      return {
        category: item.category,
        equipmentCount: item.equipmentCount,
        status: item.status,
        warningText: item.warningText,
        recentValue: item.latestValue,
      };
    })(),
  ].filter(Boolean) as Array<{
    category: string;
    equipmentCount: number;
    status: 'normal' | 'warning' | 'critical';
    warningText?: string;
    recentValue?: string;
  }>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div
        style={{
          border: '1px solid rgba(56, 189, 248, 0.25)',
          borderRadius: 7,
          backgroundColor: 'rgba(8, 47, 73, 0.35)',
          padding: '6px 8px',
          fontSize: 10,
          color: '#bae6fd',
        }}
      >
        체감온도 관련 설비 <strong style={{ color: '#fff' }}>{tempEquipmentCount}대</strong>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
      {cards.map((card) => {
        const color = getStatusColor(
          card.status === 'critical' ? 'critical' : card.status === 'warning' ? 'warning' : 'normal'
        );
        const label =
          card.status === 'critical' ? '위험' : card.status === 'warning' ? '주의' : '정상';
        return (
          <div
            key={card.category}
            style={{
              border: `1px solid ${color}66`,
              borderRadius: 7,
              backgroundColor: 'rgba(15, 23, 42, 0.6)',
              padding: '7px 8px',
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 700, color: '#e2e8f0', marginBottom: 3 }}>
              {card.category}
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 10,
                color: '#93c5fd',
              }}
            >
              <span>설비</span>
              <span>{card.equipmentCount}대</span>
            </div>
            {card.recentValue && (
              <div
                style={{
                  marginTop: 2,
                  fontSize: 9,
                  color: '#cbd5e1',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
                title={`대표값: ${card.recentValue}`}
              >
                대표값: {card.recentValue}
              </div>
            )}
            <div style={{ textAlign: 'right', fontSize: 10, color, fontWeight: 700, marginTop: 2 }}>
              {label}
            </div>
            {card.status !== 'normal' && card.warningText && (
              <div
                style={{
                  marginTop: 3,
                  fontSize: 9,
                  color: '#fcd34d',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
                title={`경고 1건: ${card.warningText}`}
              >
                경고 1건: {card.warningText}
              </div>
            )}
          </div>
        );
      })}
      </div>
    </div>
  );
}

export function SiteMonitoringPanel({
  detailLocation,
  isSiteFactoryView,
  sitePlants,
  defaultFactoryName,
  onSelectPlant,
  onCloseDetail,
  onCollapse,
}: SiteMonitoringPanelProps) {
  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'rgba(7, 20, 45, 0.97)',
        color: '#e2e8f0',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 14px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          flexShrink: 0,
        }}
      >
        <span style={{ fontSize: 13, fontWeight: 700 }}>
          {detailLocation
            ? `${detailLocation.nameKo || detailLocation.name} 현황`
            : isSiteFactoryView
              ? '제조공장 요약'
              : '공장 환경 요약'}
        </span>
        <button
          type="button"
          onClick={onCollapse}
          style={{
            border: 'none',
            background: 'transparent',
            color: '#94a3b8',
            cursor: 'pointer',
            padding: 4,
            display: 'flex',
            alignItems: 'center',
          }}
          aria-label="패널 접기"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
        {detailLocation ? (
          <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {(() => {
              const tel = getPlantTelemetry(detailLocation.id);
              return (
                <div
                  style={{
                    border: '1px solid rgba(56, 189, 248, 0.25)',
                    borderRadius: 8,
                    padding: '8px 10px',
                    backgroundColor: 'rgba(8, 47, 73, 0.35)',
                    fontSize: 11,
                    color: '#bae6fd',
                  }}
                >
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>수집·통신 요약</div>
                  <div style={{ color: '#e2e8f0', lineHeight: 1.45 }}>
                    수집 포인트 <strong>{tel.collectingPoints.toLocaleString()}</strong> · 온라인{' '}
                    <strong>{tel.onlineRatePercent}%</strong>
                    <br />
                    마지막 반영 <span style={{ color: '#93c5fd' }}>{tel.lastUpdate}</span>
                  </div>
                </div>
              );
            })()}
            <div style={{ fontSize: 11, color: '#93c5fd', fontWeight: 700, marginBottom: 2 }}>
              카테고리별 센서 현황
            </div>
            {getPlantCategoryStatuses(detailLocation.id).map((cat) => (
              <CategoryDetailCard key={cat.category} cat={cat} />
            ))}
            <div style={{ fontSize: 11, color: '#93c5fd', fontWeight: 700, marginTop: 4 }}>
              최근 수집 데이터
            </div>
            <TelemetryTable rows={getPlantTelemetry(detailLocation.id).rows} />
            {detailLocation.id === 'kr-factory-site-plant5' && (
              <>
                <div style={{ fontSize: 11, color: '#93c5fd', fontWeight: 700, marginTop: 4 }}>
                  환경 카테고리 요약 (제조 5공장)
                </div>
                <Site5EnvironmentSummaryCards />
                <div style={{ fontSize: 11, color: '#93c5fd', fontWeight: 700, marginTop: 4 }}>
                  환경 카테고리 설비 현황 (제조 5공장)
                </div>
                <Site5EnvironmentEquipmentTable />
              </>
            )}
            {/* {detailLocation.id === 'kr-factory-site-plant5' && (
              <div style={{ fontSize: 10, color: '#64748b', lineHeight: 1.4 }}>
                5공장 지도에서 동일 위치를 한 번 더 누르면 센서 위치·상세 패널로 전환됩니다.
              </div>
            )} */}
            <button
              type="button"
              onClick={onCloseDetail}
              style={{
                marginTop: 4,
                padding: '8px 10px',
                borderRadius: 8,
                border: '1px solid rgba(255,255,255,0.2)',
                backgroundColor: 'rgba(255,255,255,0.04)',
                color: '#e2e8f0',
                cursor: 'pointer',
                fontSize: 12,
              }}
            >
              닫기
            </button>
          </div>
        ) : isSiteFactoryView ? (
          <div style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div
              style={{
                border: '1px solid rgba(56, 189, 248, 0.25)',
                borderRadius: 8,
                padding: '8px 10px',
                backgroundColor: 'rgba(8, 47, 73, 0.35)',
                display: 'grid',
                gap: 5,
              }}
            >
              <div style={{ fontSize: 11, color: '#e0f2fe', fontWeight: 700 }}>제조공장 카테고리 핵심 포인트</div>
              {SITE_FACTORY_CATEGORY_HIGHLIGHTS.map((item) => {
                const color = getStatusColor(item.status === 'warning' ? 'warning' : 'normal');
                return (
                  <div
                    key={item.category}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '72px 1fr',
                      gap: 6,
                      fontSize: 10,
                      alignItems: 'center',
                    }}
                    title={item.detail}
                  >
                    <span style={{ color, fontWeight: 700 }}>{item.category}</span>
                    <span
                      style={{
                        color: '#cbd5e1',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {item.detail}
                    </span>
                  </div>
                );
              })}
            </div>
            {sitePlants.map((plant) => {
              const categories = getPlantCategoryStatuses(plant.id);
              const worst = getWorstStatus(categories);
              const borderColor = getStatusColor(worst);
              const issueCount = categories.filter((c) => c.status !== 'normal').length;
              const plantDetail = SITE_PLANT_DETAIL_SUMMARY[plant.id];

              return (
                <button
                  key={plant.id}
                  type="button"
                  onClick={() => onSelectPlant(plant)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '8px 10px',
                    borderRadius: 8,
                    border: `1px solid ${issueCount > 0 ? `${borderColor}55` : 'rgba(255,255,255,0.1)'}`,
                    backgroundColor: 'rgba(15, 23, 42, 0.6)',
                    color: '#e2e8f0',
                    cursor: 'pointer',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 6,
                    }}
                  >
                    <span style={{ fontSize: 12, fontWeight: 700 }}>
                      {plant.nameKo || plant.name}
                    </span>
                    {issueCount > 0 && (
                      <span
                        style={{
                          backgroundColor: worst === 'critical' ? '#ef4444' : '#f59e0b',
                          color: '#fff',
                          borderRadius: 10,
                          padding: '1px 6px',
                          fontSize: 10,
                          fontWeight: 700,
                        }}
                      >
                        이상 {issueCount}
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '3px 8px',
                    }}
                  >
                    {categories.map((cat) => {
                      const cfg = PLANT_CATEGORY_CONFIG[cat.category];
                      const color = getStatusColor(cat.status);
                      return (
                        <div
                          key={cat.category}
                          style={{ display: 'flex', alignItems: 'center', gap: 4 }}
                        >
                          <cfg.Icon size={9} color={cfg.color} />
                          <span style={{ fontSize: 10, color: '#64748b', flex: 1 }}>
                            {cfg.label}
                          </span>
                          <div
                            style={{
                              width: 5,
                              height: 5,
                              borderRadius: '50%',
                              backgroundColor: color,
                            }}
                          />
                        </div>
                      );
                    })}
                  </div>
                  {plantDetail && (
                    <div style={{ marginTop: 6, display: 'grid', gap: 2 }}>
                      <div
                        style={{
                          fontSize: 10,
                          color: issueCount > 0 ? '#fcd34d' : '#94a3b8',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                        title={`경고: ${plantDetail.warning} / ${plantDetail.location}`}
                      >
                        경고: {plantDetail.warning}
                      </div>
                      <div
                        style={{
                          fontSize: 10,
                          color: '#93c5fd',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                        title={`위치: ${plantDetail.location}`}
                      >
                        위치: {plantDetail.location}
                      </div>
                      <div
                        style={{
                          fontSize: 10,
                          color: '#cbd5e1',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                        title={`주요 설비: ${plantDetail.keyEquipments.join(', ')}`}
                      >
                        주요 설비: {plantDetail.keyEquipments.join(', ')}
                      </div>
                      <div style={{ fontSize: 10, color: '#7dd3fc' }}>
                        체감온도 설비 {plantDetail.tempEquipmentCount}대
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <FactoryWeatherCard factoryName={defaultFactoryName} />
            <div
              style={{
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 8,
                padding: '10px 12px',
                backgroundColor: 'rgba(15, 23, 42, 0.45)',
                fontSize: 11,
                color: '#cbd5e1',
                lineHeight: 1.5,
              }}
            >
              사용법인/대리점을 선택하면 공장별 상세 모니터링 데이터가 표시됩니다.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
