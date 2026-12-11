'use client';

import React, { useState, useMemo } from 'react';
import { Typography } from '@mui/material';
import { MainLayout } from '@/widgets/main-layout/ui/MainLayout';
import { WorkplacePageLayout } from '@/widgets/main-layout/ui/WorkplacePageLayout';
import { sidebarMenuItems, findMenuItemPathByHref } from '@/shared/config/menu';
import { ALARM_POINTS, TREND_DATA, HISTORY_RECORDS } from '@/entities/electricity/model/mockData';
import { FactoryImageOverlay } from '@/features/electricity-monitor/ui/FactoryImageOverlay';
import { ElectricityTrendChart } from '@/features/electricity-monitor/ui/ElectricityTrendChart';
import { ElectricityHistoryTable } from '@/features/electricity-monitor/ui/ElectricityHistoryTable';
import { EnvironmentPieChartsRow } from '@/features/electricity-monitor/ui/EnvironmentPieChartsRow';

const SCREEN_TITLE = '환경 - 대기질(적산전력량) 모니터링';

export default function EnvironmentPage() {
  const breadcrumbPath =
    findMenuItemPathByHref(sidebarMenuItems, '/workplace/site5/environment') ?? [];

  const [selectedPointId, setSelectedPointId] = useState<string | null>(null);

  const { filterZoneId, filteredRecords, alarmMarker } = useMemo(() => {
    const filterZoneId = selectedPointId
      ? (ALARM_POINTS.find((p) => p.id === selectedPointId)?.zoneId ?? null)
      : null;
    const clickedPoint = selectedPointId
      ? ALARM_POINTS.find((p) => p.id === selectedPointId)
      : null;
    const alarmMarker = clickedPoint
      ? (() => {
          const latest = HISTORY_RECORDS.filter((r) => r.zoneId === clickedPoint!.zoneId)[0];
          const time = latest?.timestamp?.split(' ')[1] ?? '10:00';
          return {
            time,
            zoneId: clickedPoint.zoneId,
            value: latest?.value ?? clickedPoint.value,
          };
        })()
      : null;
    return {
      filterZoneId,
      filteredRecords: filterZoneId
        ? HISTORY_RECORDS.filter((r) => r.zoneId === filterZoneId)
        : HISTORY_RECORDS,
      alarmMarker,
    };
  }, [selectedPointId]);

  const selectedZoneId = filterZoneId;

  const handlePointClick = (id: string) => {
    setSelectedPointId((prev) => (prev === id ? null : id));
  };

  return (
    <MainLayout>
      <WorkplacePageLayout breadcrumbPath={breadcrumbPath}>
        <div
          style={{
            width: '100%',
            height: '100%',
            flex: 1,
            minHeight: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <Typography sx={{ fontSize: 16, fontWeight: 700, color: '#002c5f', flexShrink: 0, whiteSpace: 'nowrap' }}>
            {SCREEN_TITLE}
          </Typography>

          <div
            style={{
              flex: 1,
              minHeight: 0,
              display: 'grid',
              gridTemplateColumns: '1.1fr 0.9fr',
              gap: 16,
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                minHeight: 0,
              }}
            >
              <EnvironmentPieChartsRow />
              <div style={{ flex: 1, minHeight: 0 }}>
                <FactoryImageOverlay
                  points={ALARM_POINTS}
                  selectedPointId={selectedPointId}
                  onPointClick={handlePointClick}
                  hideTitle
                />
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                minHeight: 0,
                overflow: 'hidden',
              }}
            >
              <ElectricityTrendChart
                data={TREND_DATA}
                selectedZoneId={selectedZoneId}
                focusZoneId={filterZoneId}
                alarmMarker={alarmMarker}
              />
              <ElectricityHistoryTable records={filteredRecords} selectedZoneId={selectedZoneId} />
            </div>
          </div>
        </div>
      </WorkplacePageLayout>
    </MainLayout>
  );
}
