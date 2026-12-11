'use client';

import React, { Suspense, useState, useMemo } from 'react';
import { useSearchParams, usePathname } from 'next/navigation';
import { Typography } from '@mui/material';
import { MainLayout } from '@/widgets/main-layout/ui/MainLayout';
import { WorkplacePageLayout } from '@/widgets/main-layout/ui/WorkplacePageLayout';
import { sidebarMenuItems, findMenuItemPathByHref } from '@/shared/config/menu';
import {
  SAFETY_ALARM_POINTS,
  SAFETY_TREND_DATA,
  SAFETY_HISTORY_RECORDS,
  SHE_ALARM_TO_SAFETY_POINT_MAP,
} from '@/entities/safety/model/mockData';
import { SafetyFactoryOverlay } from '@/features/safety-monitor/ui/SafetyFactoryOverlay';
import { SafetyTrendChart } from '@/features/safety-monitor/ui/SafetyTrendChart';
import { SafetyHistoryTable } from '@/features/safety-monitor/ui/SafetyHistoryTable';
import { SafetyPieChartsRow } from '@/features/safety-monitor/ui/SafetyPieChartsRow';

const SCREEN_TITLE = '안전 - 화재 모니터링';

function SafetyPageContent() {
  const searchParams = useSearchParams();
  const alarmId = searchParams.get('alarmId');
  const alarmTime = searchParams.get('alarmTime');

  const pathname = usePathname();
  const breadcrumbPath = findMenuItemPathByHref(sidebarMenuItems, pathname ?? '/workplace/site5/safety') ?? [];

  const [selectedPointId, setSelectedPointId] = useState<string | null>(null);

  const { displayPoints, blinkPointId, filterZoneId, filteredRecords, alarmMarker } =
    useMemo(() => {
      const pointId = alarmId ? SHE_ALARM_TO_SAFETY_POINT_MAP[alarmId] : null;
      const point = pointId ? SAFETY_ALARM_POINTS.find((p) => p.id === pointId) : null;

      const filterZoneId = selectedPointId
        ? (SAFETY_ALARM_POINTS.find((p) => p.id === selectedPointId)?.zoneId ?? null)
        : (point?.zoneId ?? null);

      const clickedPoint = selectedPointId
        ? SAFETY_ALARM_POINTS.find((p) => p.id === selectedPointId)
        : null;
      const alarmMarker =
        alarmTime && point
          ? { time: alarmTime, zoneId: point.zoneId, value: point.value }
          : clickedPoint
            ? (() => {
                const latest = SAFETY_HISTORY_RECORDS.filter(
                  (r) => r.zoneId === clickedPoint.zoneId
                )[0];
                const time = latest?.timestamp?.split(' ')[1] ?? '10:00';
                return {
                  time,
                  zoneId: clickedPoint.zoneId,
                  value: latest?.value ?? clickedPoint.value,
                };
              })()
            : null;

      const base = {
        displayPoints: pointId && point ? [point] : SAFETY_ALARM_POINTS,
        blinkPointId: pointId && point ? pointId : null,
        filterZoneId,
        filteredRecords: filterZoneId
          ? SAFETY_HISTORY_RECORDS.filter((r) => r.zoneId === filterZoneId)
          : SAFETY_HISTORY_RECORDS,
        alarmMarker,
      };
      return base;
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
          <Typography sx={{ fontSize: 16, fontWeight: 700, color: '#002c5f', flexShrink: 0 }}>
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
              <SafetyPieChartsRow />
              <div style={{ flex: 1, minHeight: 0 }}>
                <SafetyFactoryOverlay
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
              <SafetyTrendChart
                data={SAFETY_TREND_DATA}
                selectedZoneId={selectedZoneId}
                focusZoneId={filterZoneId}
                alarmMarker={alarmMarker}
              />
              <SafetyHistoryTable records={filteredRecords} selectedZoneId={selectedZoneId} />
            </div>
          </div>
        </div>
      </WorkplacePageLayout>
    </MainLayout>
  );
}

export default function SafetyPage() {
  return (
    <Suspense fallback={<MainLayout><WorkplacePageLayout breadcrumbPath={[{ id: 'safety', label: '안전' }]}><div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6e6e6e' }}>로딩 중...</div></WorkplacePageLayout></MainLayout>}>
      <SafetyPageContent />
    </Suspense>
  );
}
