'use client';

import React from 'react';
import { AdvancedMarker } from '@vis.gl/react-google-maps';
import type { Location } from '@/entities/location/model/types';
import {
  getPlantCategoryStatuses,
  getWorstStatus,
  getStatusColor,
  PLANT_CATEGORY_CONFIG,
  type PlantCategoryStatus,
} from '@/entities/monitoring/model/siteMonitoring';
import { getPlantTelemetry } from '@/entities/monitoring/model/sitePlantTelemetry';
import { SITE5_ENVIRONMENT_EQUIPMENT } from '@/entities/monitoring/model/site5EnvironmentEquipment';
import { SITE_PLANT_DETAIL_SUMMARY } from '@/entities/monitoring/model/siteFactoryDetailSummary';

interface SitePlantSummaryMarkersProps {
  plants: Location[];
  onSelectPlant: (plant: Location) => void;
}

function CategoryRow({ cat }: { cat: PlantCategoryStatus }) {
  const cfg = PLANT_CATEGORY_CONFIG[cat.category];
  const color = getStatusColor(cat.status);
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 5,
        paddingTop: 4,
        borderTop: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <cfg.Icon size={10} color={cfg.color} />
      <span style={{ fontSize: 10, color: '#94a3b8', flex: 1 }}>{cfg.label}</span>
      <div
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          backgroundColor: color,
          boxShadow: cat.status !== 'normal' ? `0 0 5px ${color}` : undefined,
        }}
      />
      <span
        style={{
          fontSize: 10,
          color,
          fontWeight: cat.status !== 'normal' ? 700 : 400,
          minWidth: 36,
          textAlign: 'right',
        }}
      >
        {cat.detail}
      </span>
    </div>
  );
}

export const SitePlantSummaryMarkers = React.memo(function SitePlantSummaryMarkers({
  plants,
  onSelectPlant,
}: SitePlantSummaryMarkersProps) {
  const [hoveredPlantId, setHoveredPlantId] = React.useState<string | null>(null);

  return (
    <>
      {plants.map((plant) => {
        const categories = getPlantCategoryStatuses(plant.id);
        const worst = getWorstStatus(categories);
        const borderColor = getStatusColor(worst);
        const issueCount = categories.filter((c) => c.status !== 'normal').length;
        const tel = getPlantTelemetry(plant.id);
        const latestRow = tel.rows[0];
        const plant5Warning = SITE5_ENVIRONMENT_EQUIPMENT.find((i) => i.warningText)?.warningText;
        const plantDetail = SITE_PLANT_DETAIL_SUMMARY[plant.id];
        const issueSummary =
          plant.id === 'kr-factory-site-plant5' && plant5Warning
            ? plant5Warning
            : categories
                  .filter((c) => c.status !== 'normal')
                  .map((c) => `${PLANT_CATEGORY_CONFIG[c.category].label} ${c.detail}`)
                  .slice(0, 1)[0] ?? '이상 항목 없음';

        return (
          <AdvancedMarker
            key={plant.id}
            position={plant.coordinates}
            zIndex={hoveredPlantId === plant.id ? 9999 : 1}
          >
            <button
              type="button"
              onClick={() => onSelectPlant(plant)}
              onMouseEnter={() => setHoveredPlantId(plant.id)}
              onMouseLeave={() => setHoveredPlantId((prev) => (prev === plant.id ? null : prev))}
              style={{
                cursor: 'pointer',
                backgroundColor: 'rgba(7, 20, 45, 0.94)',
                color: '#e2e8f0',
                border: `1.5px solid ${borderColor}`,
                borderRadius: 9,
                padding: '7px 9px',
                minWidth: 220,
                boxShadow:
                  hoveredPlantId === plant.id
                    ? `0 10px 26px rgba(0,0,0,0.6), 0 0 0 1px ${borderColor}55`
                    : `0 3px 14px rgba(0,0,0,0.45), 0 0 0 1px ${borderColor}25`,
                textAlign: 'left',
                transform: 'translate(10px, -14px)',
                transition: 'box-shadow 0.15s ease',
              }}
            >
              {/* Plant name + issue badge */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 5,
                }}
              >
                <span style={{ fontSize: 12, fontWeight: 700 }}>{plant.nameKo || plant.name}</span>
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
                  fontSize: 10,
                  color: '#7dd3fc',
                  marginBottom: 4,
                  lineHeight: 1.35,
                }}
              >
                {(tel.lastUpdate.split(' ')[1] ?? tel.lastUpdate).slice(0, 8)} 갱신
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: '#cbd5e1',
                  marginBottom: 4,
                  lineHeight: 1.3,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
                title={`최근값: ${latestRow?.deviceLabel ?? '-'} ${latestRow?.value ?? ''}`}
              >
                최근값: {latestRow?.deviceLabel ?? '-'} {latestRow?.value ?? ''}
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: issueCount > 0 ? '#fcd34d' : '#94a3b8',
                  marginBottom: 4,
                  lineHeight: 1.3,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
                title={issueCount > 0 ? `경고 1건: ${issueSummary}` : issueSummary}
              >
                {issueCount > 0 ? `경고 1건: ${issueSummary}` : `경고 상세: ${issueSummary}`}
              </div>
              {plantDetail && (
                <div
                  style={{
                    fontSize: 10,
                    color: '#93c5fd',
                    marginBottom: 5,
                    lineHeight: 1.3,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                  title={`${plantDetail.location} · 체감온도 설비 ${plantDetail.tempEquipmentCount}대`}
                >
                  위치: {plantDetail.location} · 체감온도 {plantDetail.tempEquipmentCount}대
                </div>
              )}

              {/* Category rows */}
              {categories.map((cat) => (
                <CategoryRow key={cat.category} cat={cat} />
              ))}
            </button>
          </AdvancedMarker>
        );
      })}
    </>
  );
});
