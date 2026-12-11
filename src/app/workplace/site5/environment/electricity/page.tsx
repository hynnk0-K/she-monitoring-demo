'use client';

import React, { Suspense, useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { Typography } from '@mui/material';
import { MainLayout } from '@/widgets/main-layout/ui/MainLayout';
import { WorkplacePageLayout } from '@/widgets/main-layout/ui/WorkplacePageLayout';
import { sidebarMenuItems, findMenuItemPathByHref } from '@/shared/config/menu';
import {
  ALARM_POINTS,
  TREND_DATA,
  HISTORY_RECORDS,
  SHE_ALARM_TO_POINT_MAP,
} from '@/entities/electricity/model/mockData';
import { FactoryImageOverlay } from '@/features/electricity-monitor/ui/FactoryImageOverlay';
import { ElectricityTrendChart } from '@/features/electricity-monitor/ui/ElectricityTrendChart';
import { ElectricityHistoryTable } from '@/features/electricity-monitor/ui/ElectricityHistoryTable';
import { EnvironmentPieChartsRow } from '@/features/electricity-monitor/ui/EnvironmentPieChartsRow';

const SCREEN_TITLE = '환경 - 대기질(적산전력량) 모니터링';

function ElectricityPageContent() {
  const searchParams = useSearchParams();
  const alarmId = searchParams.get('alarmId');
  const alarmTime = searchParams.get('alarmTime');

  const breadcrumbPath =
    findMenuItemPathByHref(sidebarMenuItems, '/workplace/site5/environment/electricity') ?? [];

  const [selectedPointId, setSelectedPointId] = useState<string | null>(null);

  const { displayPoints, blinkPointId, filterZoneId, filteredRecords, alarmMarker } =
    useMemo(() => {
      const pointId = alarmId ? SHE_ALARM_TO_POINT_MAP[alarmId] : null;
      const point = pointId ? ALARM_POINTS.find((p) => p.id === pointId) : null;

      const filterZoneId = selectedPointId
        ? (ALARM_POINTS.find((p) => p.id === selectedPointId)?.zoneId ?? null)
        : (point?.zoneId ?? null);

      const clickedPoint = selectedPointId
        ? ALARM_POINTS.find((p) => p.id === selectedPointId)
        : null;
      const alarmMarker =
        alarmTime && point
          ? { time: alarmTime, zoneId: point.zoneId, value: point.value }
          : clickedPoint
            ? (() => {
                const latest = HISTORY_RECORDS.filter((r) => r.zoneId === clickedPoint.zoneId)[0];
                const time = latest?.timestamp?.split(' ')[1] ?? '10:00';
                return {
                  time,
                  zoneId: clickedPoint.zoneId,
                  value: latest?.value ?? clickedPoint.value,
                };
              })()
            : null;

      return {
        displayPoints: pointId && point ? [point] : ALARM_POINTS,
        blinkPointId: pointId && point ? pointId : null,
        filterZoneId,
        filteredRecords: filterZoneId
          ? HISTORY_RECORDS.filter((r) => r.zoneId === filterZoneId)
          : HISTORY_RECORDS,
        alarmMarker,
      };
    }, [alarmId, alarmTime, selectedPointId]);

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
          <div className="flex flex-1 min-h-0 grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-4">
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
                  points={displayPoints}
                  selectedPointId={selectedPointId}
                  onPointClick={handlePointClick}
                  blinkPointId={blinkPointId}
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

export default function ElectricityPage() {
  return (
    <Suspense fallback={<MainLayout><WorkplacePageLayout breadcrumbPath={[{ id: 'electricity', label: '적산전력량' }]}><div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6e6e6e' }}>로딩 중...</div></WorkplacePageLayout></MainLayout>}>
      <ElectricityPageContent />
    </Suspense>
  );
}
