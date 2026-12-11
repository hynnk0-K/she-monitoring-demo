'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { SITE5_ENVIRONMENT_EQUIPMENT } from '@/entities/monitoring/model/site5EnvironmentEquipment';

const ORDER: Array<'대기' | '수질/수자원' | '폐기물' | '화학물질/유류' | '가스' | '작업환경'> = [
  '대기',
  '수질/수자원',
  '폐기물',
  '화학물질/유류',
  '가스',
  '작업환경',
];

const GROUP_STYLE: Record<string, { bg: string; border: string }> = {
  대기: { bg: 'rgba(13, 42, 74, 0.9)', border: 'rgba(56, 189, 248, 0.55)' },
  '수질/수자원': { bg: 'rgba(8, 47, 73, 0.9)', border: 'rgba(34, 211, 238, 0.55)' },
  폐기물: { bg: 'rgba(48, 36, 13, 0.9)', border: 'rgba(251, 191, 36, 0.55)' },
  '화학물질/유류': { bg: 'rgba(58, 16, 16, 0.9)', border: 'rgba(248, 113, 113, 0.55)' },
  가스: { bg: 'rgba(38, 20, 58, 0.9)', border: 'rgba(192, 132, 252, 0.55)' },
  작업환경: { bg: 'rgba(30, 41, 59, 0.9)', border: 'rgba(148, 163, 184, 0.55)' },
};

const GROUP_POS: Record<string, { left: string; top: string }> = {
  대기: { left: '1.2%', top: '4%' },
  '수질/수자원': { left: '76%', top: '4%' },
  폐기물: { left: '1.2%', top: '74%' },
  '화학물질/유류': { left: '76%', top: '74%' },
  가스: { left: '39%', top: '3%' },
  작업환경: { left: '39%', top: '74%' },
};

function statusLabel(status: 'normal' | 'warning' | 'critical') {
  if (status === 'critical') return { text: '위험', color: '#ef4444' };
  if (status === 'warning') return { text: '주의', color: '#f59e0b' };
  return { text: '정상', color: '#22c55e' };
}

export function Site5EnvironmentCategoryOverlay() {
  const router = useRouter();
  const tempEquipmentCount =
    SITE5_ENVIRONMENT_EQUIPMENT.find((i) => i.category === '체감온도')?.equipmentCount ?? 0;
  const grouped = ORDER.map((group) => ({
    group,
    items: SITE5_ENVIRONMENT_EQUIPMENT.filter((i) => i.menuGroup === group),
  })).filter((g) => g.items.length > 0);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 20,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 8,
          left: 8,
          color: '#e2e8f0',
          fontSize: 11,
          fontWeight: 700,
          zIndex: 22,
          textShadow: '0 2px 8px rgba(2,6,23,0.55)',
        }}
      >
        제조 5공장 환경설비 카테고리 현황 · 체감온도 설비 {tempEquipmentCount}대
      </div>
      {grouped.map(({ group, items }) => {
        const style = GROUP_STYLE[group];
        const pos = GROUP_POS[group] ?? { left: '2%', top: '10%' };
        const totalEquip = items.reduce((a, b) => a + b.equipmentCount, 0);
        const totalPoints = items.reduce((a, b) => a + b.collectingPoints, 0);
        return (
          <div
            key={group}
            style={{
              position: 'absolute',
              left: pos.left,
              top: pos.top,
              width: 206,
              pointerEvents: 'auto',
              backgroundColor: style.bg,
              border: `1px solid ${style.border}`,
              borderRadius: 7,
              backdropFilter: 'blur(4px)',
              boxShadow: '0 8px 16px rgba(2,6,23,0.35)',
            }}
          >
            <div
              style={{
                borderBottom: `1px solid ${style.border}`,
                padding: '5px 7px',
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                gap: 6,
              }}
            >
              <div style={{ fontSize: 11, fontWeight: 700, color: '#f8fafc' }}>{group}</div>
              <div style={{ fontSize: 8, color: '#93c5fd' }}>설비 {totalEquip}</div>
            </div>
            <div
              style={{
                padding: 5,
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 4,
              }}
            >
              {items.map((item) => {
                const s = statusLabel(item.status);
                return (
                  <div
                    key={item.category}
                    onClick={() => {
                      if (item.category === 'LNG유량계') {
                        router.push('/workplace/site5/environment/lng-flow-meter');
                      }
                    }}
                    style={{
                      backgroundColor: 'rgba(2, 6, 23, 0.58)',
                      border: `1px solid ${item.status === 'critical' ? '#ef4444' : item.status === 'warning' ? '#f59e0b' : 'rgba(148,163,184,0.35)'}`,
                      borderRadius: 4,
                      padding: '4px 5px',
                      minHeight: 56,
                      cursor: item.category === 'LNG유량계' ? 'pointer' : 'default',
                    }}
                  >
                    <div
                      style={{
                        fontSize: 8,
                        color: '#cbd5e1',
                        marginBottom: 2,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                      title={item.category}
                    >
                      {item.category}
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: 8,
                        color: '#93c5fd',
                      }}
                    >
                      <span>설비</span>
                      <span>{item.equipmentCount}</span>
                    </div>
                    <div
                      style={{
                        marginTop: 2,
                        fontSize: 8,
                        color: '#e2e8f0',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                      title={item.latestValue}
                    >
                      {item.latestValue}
                    </div>
                    {item.warningCount && item.warningText && (
                      <div
                        style={{
                          marginTop: 2,
                          fontSize: 8,
                          color: '#fcd34d',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                        title={`경고 ${item.warningCount}건: ${item.warningText}`}
                      >
                        경고 {item.warningCount}건: {item.warningText}
                      </div>
                    )}
                    <div
                      style={{
                        marginTop: 1,
                        textAlign: 'right',
                        fontSize: 8,
                        color: s.color,
                        fontWeight: 700,
                      }}
                    >
                      {s.text}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
