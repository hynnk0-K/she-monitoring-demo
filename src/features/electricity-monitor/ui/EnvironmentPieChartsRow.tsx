'use client';

import React from 'react';
import { Typography } from '@mui/material';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { suppressRechartsSizeWarning } from '@/shared/config/rechartsWarning';

suppressRechartsSizeWarning();

/** 관리항목 Top5 알람 건수 더미 */
const MANAGEMENT_DATA = [
  { name: '화재위험', value: 45, color: '#e53935' },
  { name: '유해가스누출', value: 32, color: '#ff9800' },
  { name: '센서오작동', value: 28, color: '#00aad2' },
  { name: '추락위험', value: 18, color: '#5c6bc0' },
  { name: 'BOD초과', value: 12, color: '#00897b' },
];

/** 심각도 Top4 더미 */
const SEVERITY_DATA = [
  { name: '경미', value: 52, color: '#43a047' },
  { name: '주의', value: 38, color: '#fdd835' },
  { name: '중대', value: 25, color: '#fb8c00' },
  { name: '치명', value: 10, color: '#c62828' },
];

/** 현재상태 4종 더미 */
const STATUS_DATA = [
  { name: '조치완료', value: 48, color: '#2e7d32' },
  { name: '조치중', value: 35, color: '#1976d2' },
  { name: '인지됨', value: 28, color: '#ed6c02' },
  { name: '발생중', value: 14, color: '#d32f2f' },
];

const PIE_MARGIN = { top: 4, right: 4, bottom: 8, left: 4 };

type PieRow = { name: string; value: number; color: string };

/** 파이차트 호버 툴팁: 항목, 건수 */
/** hex 색상을 alpha 0.1로 rgba 문자열로 */
function hexToRgba(hex: string, alpha = 1): string {
  const m = hex.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  if (!m) return `rgba(0,0,0,${alpha})`;
  const r = parseInt(m[1], 16);
  const g = parseInt(m[2], 16);
  const b = parseInt(m[3], 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function PieChartTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { name: string; value: number; payload?: { color?: string }; fill?: string }[];
}) {
  if (!active || !payload?.length) return null;
  const p = payload[0];
  const sliceColor = p.payload?.color ?? p.fill ?? '#e0e0e0';
  const bgColor = hexToRgba(sliceColor, 0.8);
  return (
    <div
      style={{
        backgroundColor: 'rgba(0,0,0, 0.7)',
        border: '1px solid #e0e0e0',
        borderRadius: 6,
        padding: '8px 12px',
        fontSize: 12,
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        color: '#fff',
      }}
    >
      <div style={{ marginBottom: 4 }}>
        <strong>항목</strong> | {p.name}
      </div>
      <div>
        <strong>건수</strong> | {p.value}건
      </div>
    </div>
  );
}

/** 항목·건수 테이블 (항목 앞에 색상 네모) */
function PieTable({ data }: { data: PieRow[] }) {
  return (
    <table
      style={{
        width: '100%',
        borderCollapse: 'collapse',
        fontSize: 11,
        color: '#333',
        tableLayout: 'fixed',
      }}
    >
      <colgroup>
        <col style={{ width: '72%' }} />
        <col style={{ width: '28%' }} />
      </colgroup>
      <thead>
        <tr style={{ borderBottom: '1px solid #e0e0e0' }}>
          <th
            style={{ textAlign: 'left', padding: '4px 6px', fontWeight: 600, whiteSpace: 'nowrap' }}
          >
            항목
          </th>
          <th
            style={{
              textAlign: 'right',
              padding: '4px 6px',
              fontWeight: 600,
              whiteSpace: 'nowrap',
            }}
          >
            건수
          </th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i} style={{ borderBottom: '1px solid #eee' }}>
            <td
              style={{
                padding: '3px',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  width: 10,
                  height: 10,
                  backgroundColor: row.color,
                  borderRadius: 2,
                  marginRight: 6,
                  verticalAlign: 'middle',
                }}
              />
              {row.name}
            </td>
            <td style={{ padding: '3px 6px', textAlign: 'right', whiteSpace: 'nowrap' }}>
              {row.value}건
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function EnvironmentPieChartsRow() {
  return (
    <div
      style={{
        display: 'flex',
        gap: 16,
        flexShrink: 0,
        minHeight: 180,
      }}
    >
      <div
        style={{
          flex: 1,
          backgroundColor: 'white',
          borderRadius: 8,
          padding: 12,
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
        }}
      >
        <Typography
          sx={{ fontSize: 13, fontWeight: 600, color: '#002c5f', mb: 0.5, whiteSpace: 'nowrap' }}
          align="left"
        >
          관리항목
        </Typography>
        <div style={{ flex: 1, minHeight: 140, display: 'flex', gap: 8, alignItems: 'stretch' }}>
          <div style={{ flex: '0 0 52%', minWidth: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart margin={PIE_MARGIN}>
                <Pie
                  data={MANAGEMENT_DATA}
                  cx="50%"
                  cy="45%"
                  innerRadius={30}
                  outerRadius={52}
                  paddingAngle={2}
                  cornerRadius={6}
                  dataKey="value"
                  nameKey="name"
                  stroke="none"
                >
                  {MANAGEMENT_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<PieChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ flex: '0 0 48%', minWidth: 0, overflow: 'auto' }}>
            <PieTable data={MANAGEMENT_DATA} />
          </div>
        </div>
      </div>
      <div
        style={{
          flex: 1,
          backgroundColor: 'white',
          borderRadius: 8,
          padding: 12,
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
        }}
      >
        <Typography
          sx={{ fontSize: 13, fontWeight: 600, color: '#002c5f', mb: 0.5, whiteSpace: 'nowrap' }}
          align="left"
        >
          심각도
        </Typography>
        <div style={{ flex: 1, minHeight: 140, display: 'flex', gap: 8, alignItems: 'stretch' }}>
          <div style={{ flex: '0 0 52%', minWidth: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart margin={PIE_MARGIN}>
                <Pie
                  data={SEVERITY_DATA}
                  cx="50%"
                  cy="45%"
                  innerRadius={30}
                  outerRadius={52}
                  paddingAngle={2}
                  cornerRadius={6}
                  dataKey="value"
                  nameKey="name"
                  stroke="none"
                >
                  {SEVERITY_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<PieChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ flex: '0 0 48%', minWidth: 0, overflow: 'auto' }}>
            <PieTable data={SEVERITY_DATA} />
          </div>
        </div>
      </div>
      <div
        style={{
          flex: 1,
          backgroundColor: 'white',
          borderRadius: 8,
          padding: 12,
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
        }}
      >
        <Typography
          sx={{ fontSize: 13, fontWeight: 600, color: '#002c5f', mb: 0.5, whiteSpace: 'nowrap' }}
          align="left"
        >
          현재상태
        </Typography>
        <div style={{ flex: 1, minHeight: 140, display: 'flex', gap: 8, alignItems: 'stretch' }}>
          <div style={{ flex: '0 0 52%', minWidth: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart margin={PIE_MARGIN}>
                <Pie
                  data={STATUS_DATA}
                  cx="50%"
                  cy="45%"
                  innerRadius={30}
                  outerRadius={52}
                  paddingAngle={2}
                  cornerRadius={6}
                  dataKey="value"
                  nameKey="name"
                  stroke="none"
                >
                  {STATUS_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<PieChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ flex: '0 0 48%', minWidth: 0, overflow: 'auto' }}>
            <PieTable data={STATUS_DATA} />
          </div>
        </div>
      </div>
    </div>
  );
}
