'use client';

import React from 'react';
import { Box, Card, CardContent, Chip, Typography } from '@mui/material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { MainLayout } from '@/widgets/main-layout/ui/MainLayout';
import { WorkplacePageLayout } from '@/widgets/main-layout/ui/WorkplacePageLayout';
import { sidebarMenuItems, findMenuItemPathByHref } from '@/shared/config/menu';
import { suppressRechartsSizeWarning } from '@/shared/config/rechartsWarning';

suppressRechartsSizeWarning();

type SensorPoint = {
  id: string;
  name: string;
  x: number;
  y: number;
  line: string;
  current: number;
};

const LNG_SENSORS: SensorPoint[] = [
  { id: 'LNG-01', name: 'LNG유량계 #01', x: 40, y: 28, line: '유틸리티 메인', current: 1912 },
  { id: 'LNG-02', name: 'LNG유량계 #02', x: 52, y: 28, line: '유틸리티 메인', current: 1875 },
  { id: 'LNG-03', name: 'LNG유량계 #03', x: 33, y: 47, line: '상도 1라인', current: 1732 },
  { id: 'LNG-04', name: 'LNG유량계 #04', x: 45, y: 47, line: '상도 1라인', current: 1764 },
  { id: 'LNG-05', name: 'LNG유량계 #05', x: 58, y: 47, line: '상도 1라인', current: 1688 },
  { id: 'LNG-11', name: 'LNG유량계 #11', x: 37, y: 67, line: '상도 2라인', current: 1922 },
  { id: 'LNG-12', name: 'LNG유량계 #12', x: 50, y: 67, line: '상도 2라인', current: 1814 },
  { id: 'LNG-13', name: 'LNG유량계 #13', x: 63, y: 67, line: '상도 2라인', current: 1866 },
];

function makeSeries(base: number) {
  return Array.from({ length: 24 }, (_, i) => {
    const hour = String(i).padStart(2, '0');
    const wave = Math.sin(i / 3) * 45 + Math.cos(i / 4) * 18;
    return {
      time: `${hour}:00`,
      flow: Math.round(base + wave),
      warn: 1950,
    };
  });
}

export default function LngFlowMeterPage() {
  const breadcrumbPath =
    findMenuItemPathByHref(sidebarMenuItems, '/workplace/site5/environment/lng-flow-meter') ?? [];
  const [selectedSensorId, setSelectedSensorId] = React.useState('LNG-11');
  const selectedSensor = LNG_SENSORS.find((s) => s.id === selectedSensorId) ?? LNG_SENSORS[0];
  const chartData = React.useMemo(() => makeSeries(selectedSensor.current), [selectedSensor]);

  return (
    <MainLayout>
      <WorkplacePageLayout breadcrumbPath={breadcrumbPath}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, minHeight: 0, flex: 1 }}>
          <Typography sx={{ fontSize: 16, fontWeight: 700, color: '#002c5f' }}>
            환경 - LNG유량계 상세 모니터링
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: '1.2fr 0.8fr',
              gap: 1.5,
              minHeight: 0,
              flex: 1,
            }}
          >
            <Card variant="outlined" sx={{ minHeight: 0 }}>
              <CardContent
                sx={{ p: 1, height: '100%', display: 'flex', flexDirection: 'column', gap: 1 }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    px: 0.5,
                  }}
                >
                  <Typography sx={{ fontSize: 12, fontWeight: 700, color: '#334155' }}>
                    제조 5공장 LNG 유량계 도면 (센서 위치)
                  </Typography>
                  <Chip size="small" label={`선택: ${selectedSensor.name}`} />
                </Box>
                <Box
                  sx={{
                    position: 'relative',
                    borderRadius: 1,
                    border: '1px solid #cbd5e1',
                    background:
                      'linear-gradient(180deg, rgba(15,23,42,0.92) 0%, rgba(30,41,59,0.9) 100%)',
                    flex: 1,
                    minHeight: 0,
                    overflow: 'hidden',
                  }}
                >
                  <Box
                    sx={{
                      position: 'absolute',
                      left: '6%',
                      top: '18%',
                      width: '68%',
                      height: '58%',
                      border: '2px solid rgba(226,232,240,0.75)',
                      borderRadius: 1,
                      backgroundColor: 'rgba(186, 230, 253, 0.18)',
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      left: '26%',
                      top: '28%',
                      width: '42%',
                      height: 2,
                      bgcolor: '#e2e8f0',
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      left: '24%',
                      top: '48%',
                      width: '48%',
                      height: 2,
                      bgcolor: '#e2e8f0',
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      left: '22%',
                      top: '68%',
                      width: '52%',
                      height: 2,
                      bgcolor: '#e2e8f0',
                    }}
                  />

                  {LNG_SENSORS.map((sensor) => {
                    const selected = sensor.id === selectedSensorId;
                    return (
                      <button
                        key={sensor.id}
                        type="button"
                        onClick={() => setSelectedSensorId(sensor.id)}
                        style={{
                          position: 'absolute',
                          left: `${sensor.x}%`,
                          top: `${sensor.y}%`,
                          transform: 'translate(-50%, -50%)',
                          border: selected ? '2px solid #22d3ee' : '1px solid #93c5fd',
                          background: selected ? '#0f172a' : 'rgba(15,23,42,0.86)',
                          color: '#e2e8f0',
                          borderRadius: 6,
                          padding: '3px 6px',
                          fontSize: 10,
                          fontWeight: 700,
                          cursor: 'pointer',
                          boxShadow: selected ? '0 0 0 2px rgba(34,211,238,0.25)' : 'none',
                        }}
                        title={`${sensor.name} (${sensor.line})`}
                      >
                        {sensor.current}
                      </button>
                    );
                  })}
                </Box>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ minHeight: 0 }}>
              <CardContent
                sx={{ p: 1.2, height: '100%', display: 'flex', flexDirection: 'column', gap: 1 }}
              >
                <Typography sx={{ fontSize: 12, fontWeight: 700, color: '#334155' }}>
                  {selectedSensor.name} 추이
                </Typography>
                <Typography sx={{ fontSize: 11, color: '#64748b' }}>
                  위치: {selectedSensor.line} · 현재 {selectedSensor.current} Nm3/h
                </Typography>
                <Box sx={{ flex: 1, minHeight: 0 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="time" tick={{ fontSize: 10 }} />
                      <YAxis tick={{ fontSize: 10 }} />
                      <Tooltip />
                      <ReferenceLine y={1950} stroke="#ef4444" strokeDasharray="4 4" />
                      <Line
                        type="monotone"
                        dataKey="flow"
                        stroke="#2563eb"
                        dot={false}
                        strokeWidth={2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </WorkplacePageLayout>
    </MainLayout>
  );
}
