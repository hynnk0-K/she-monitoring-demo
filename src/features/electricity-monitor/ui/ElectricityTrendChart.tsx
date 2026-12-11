'use client';

import React from 'react';
import { Typography } from '@mui/material';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
  ReferenceDot,
} from 'recharts';
import type { ElectricityTrendDataPoint } from '@/entities/electricity/model/types';
import {
  ZONE_CONFIG,
  ELECTRICITY_THRESHOLD_CAUTION,
  ELECTRICITY_THRESHOLD_SEVERE,
} from '@/entities/electricity/model/mockData';
import { suppressRechartsSizeWarning } from '@/shared/config/rechartsWarning';

suppressRechartsSizeWarning();

/** SHEInfoPanel에서 알람 클릭 시 트렌드 차트에 표시할 마커 */
export interface AlarmMarker {
  time: string;
  zoneId: string;
  value: number;
}

interface ElectricityTrendChartProps {
  data: ElectricityTrendDataPoint[];
  selectedZoneId: string | null;
  /** 알람 포커스: 해당 구역만 표시 */
  focusZoneId?: string | null;
  /** 알람 발생 시점 마커 (SHEInfoPanel에서 진입 시) */
  alarmMarker?: AlarmMarker | null;
}

export function ElectricityTrendChart({
  data,
  selectedZoneId,
  focusZoneId = null,
  alarmMarker = null,
}: ElectricityTrendChartProps) {
  const [isChartReady, setIsChartReady] = React.useState(false);
  React.useEffect(() => {
    setIsChartReady(true);
  }, []);

  const allZones = Object.entries(ZONE_CONFIG);
  const zones = focusZoneId ? allZones.filter(([zoneId]) => zoneId === focusZoneId) : allZones;

  const hasAlarmTimeInData = alarmMarker && data.some((d) => d.time === alarmMarker.time);
  const chartData = React.useMemo(() => {
    if (!alarmMarker || hasAlarmTimeInData) return data;
    const prev = data.find((d) => d.time <= alarmMarker!.time);
    const insert: ElectricityTrendDataPoint = {
      time: alarmMarker.time,
      zone1: prev?.zone1 ?? 0,
      zone2: prev?.zone2 ?? 0,
      zone3: prev?.zone3 ?? 0,
      [alarmMarker.zoneId]: alarmMarker.value,
    } as ElectricityTrendDataPoint;
    const idx = data.findIndex((d) => d.time > alarmMarker!.time);
    const newData = [...data];
    newData.splice(idx >= 0 ? idx : data.length, 0, insert);
    return newData;
  }, [data, alarmMarker, hasAlarmTimeInData]);

  return (
    <div
      style={{
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 16,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1, color: '#002c5f' }}>
        시간별 적산전력량 추이 (kWh)
      </Typography>

      <div style={{ width: '100%', height: 280, minHeight: 280 }}>
        {isChartReady ? (
          <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={280}>
            <AreaChart data={chartData} margin={{ top: 36, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis dataKey="time" tick={{ fontSize: 12, fill: '#6e6e6e' }} tickLine={false} />
            <YAxis
              domain={[0, 2500]}
              tick={{ fontSize: 12, fill: '#6e6e6e' }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                borderRadius: 8,
                border: '1px solid #e0e0e0',
                fontSize: 13,
              }}
              formatter={(value, name) => {
                const n = name ?? '';
                const zone = ZONE_CONFIG[n as keyof typeof ZONE_CONFIG];
                return [`${(value ?? 0).toLocaleString()} kWh`, zone?.label ?? n];
              }}
            />
            <Legend
              formatter={(value: string) => {
                const zone = ZONE_CONFIG[value as keyof typeof ZONE_CONFIG];
                return zone?.label ?? value;
              }}
              wrapperStyle={{ fontSize: 12 }}
            />

            <ReferenceLine
              y={ELECTRICITY_THRESHOLD_CAUTION}
              stroke="#ffc107"
              strokeDasharray="6 3"
              strokeWidth={1.5}
              label={{
                value: `주의 ${ELECTRICITY_THRESHOLD_CAUTION.toLocaleString()} kWh`,
                position: 'insideTopRight',
                fill: '#ffc107',
                fontSize: 11,
                fontWeight: 600,
              }}
            />
            <ReferenceLine
              y={ELECTRICITY_THRESHOLD_SEVERE}
              stroke="#dc3545"
              strokeDasharray="6 3"
              strokeWidth={2}
              label={{
                value: `중대 ${ELECTRICITY_THRESHOLD_SEVERE.toLocaleString()} kWh`,
                position: 'insideTopRight',
                fill: '#dc3545',
                fontSize: 11,
                fontWeight: 600,
              }}
            />

            {alarmMarker && (
              <>
                <ReferenceLine
                  x={alarmMarker.time}
                  stroke="#b71c1c"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                />
                <ReferenceDot
                  x={alarmMarker.time}
                  y={alarmMarker.value}
                  r={6}
                  fill="#b71c1c"
                  stroke="white"
                  strokeWidth={2}
                  label={{
                    value: `알람 발생 ${alarmMarker.value.toLocaleString()} kWh`,
                    position: 'right',
                    fill: '#b71c1c',
                    fontSize: 10,
                    fontWeight: 600,
                  }}
                />
              </>
            )}

            {zones.map(([zoneId, zone]) => {
              const isHighlighted =
                !selectedZoneId || selectedZoneId === zoneId || focusZoneId === zoneId;
              return (
                <Area
                  key={zoneId}
                  type="monotone"
                  dataKey={zoneId}
                  stroke={zone.color}
                  fill={zone.color}
                  fillOpacity={isHighlighted ? 0.15 : 0.03}
                  strokeWidth={isHighlighted ? 2.5 : 1}
                  strokeOpacity={isHighlighted ? 1 : 0.3}
                />
              );
            })}
            </AreaChart>
          </ResponsiveContainer>
        ) : null}
      </div>
    </div>
  );
}
