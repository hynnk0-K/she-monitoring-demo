'use client';

import React from 'react';
import Link from 'next/link';
import type { Location } from '@/entities/location/model/types';

import { TriangleAlert, Cross, Sprout, Ellipsis } from 'lucide-react';

interface SHEInfoPanelProps {
  location: Location;
  onClose: () => void;
}

// 알람 카테고리에 따른 아이콘과 색상
const getCategoryInfo = (category: string) => {
  switch (category) {
    case 'safety':
      return {
        Icon: TriangleAlert,
        label: '안전',
        color: 'text-red-600',
        iconColor: '#dc2626',
      };
    case 'health':
      return {
        Icon: Cross,
        label: '보건',
        color: 'text-blue-600',
        iconColor: '#2563eb',
      };
    case 'environment':
      return {
        Icon: Sprout,
        label: '환경',
        color: 'text-green-600',
        iconColor: '#16a34a',
      };
    default:
      return {
        Icon: Ellipsis,
        label: '기타',
        color: 'text-gray-600',
        iconColor: '#4b5563',
      };
  }
};

const SITE5_PLANT_ID = 'kr-factory-site-plant5';

export default function SHEInfoPanel({ location, onClose }: SHEInfoPanelProps) {
  const { sheStats } = location;
  const hasMonitoringPage = location.id === SITE5_PLANT_ID;
  const [position, setPosition] = React.useState<{ x: number; y: number } | null>(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const dragStartRef = React.useRef({ x: 0, y: 0 });
  const panelRef = React.useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (panelRef.current && !(e.target as HTMLElement).closest('button')) {
      e.preventDefault();
      const rect = panelRef.current.getBoundingClientRect();
      dragStartRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
      setPosition({ x: rect.left, y: rect.top });
      setIsDragging(true);
    }
  };

  const handleMouseMove = React.useCallback((e: MouseEvent) => {
    const { x, y } = dragStartRef.current;
    setPosition({
      x: e.clientX - x,
      y: e.clientY - y,
    });
  }, []);

  const handleMouseUp = React.useCallback(() => {
    setIsDragging(false);
  }, []);

  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  return (
    <div
      ref={panelRef}
      className="rounded-lg shadow-2xl max-w-md w-96 z-50"
      style={{
        position: position !== null ? 'fixed' : 'absolute',
        top: position === null ? '1rem' : `${position.y}px`,
        right: position === null ? '1rem' : 'auto',
        bottom: 'auto',
        left: position !== null ? `${position.x}px` : 'auto',
        cursor: isDragging ? 'grabbing' : 'default',
        zIndex: 9999,
        backgroundColor: '#ffffff',
        userSelect: isDragging ? 'none' : 'auto',
      }}
    >
      {/* 헤더 */}
      <div
        className="text-white p-4 rounded-t-lg"
        onMouseDown={handleMouseDown}
        style={{
          cursor: isDragging ? 'grabbing' : 'grab',
          background: 'linear-gradient(to right, #1e3a8a, #1e40af)',
        }}
      >
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-bold text-lg">{location.nameKo || location.name}</h3>
            <p className="text-sm text-blue-100 mt-1">
              {location.nameKo || location.name} 현황 모니터링
            </p>
          </div>
          <button
            onClick={onClose}
            onMouseDown={(e) => e.stopPropagation()}
            className="text-white hover:bg-white/20 rounded-full w-8 h-8 flex items-center justify-center transition-colors"
            aria-label="닫기"
            style={{ cursor: 'pointer' }}
          >
            ✕
          </button>
        </div>
      </div>

      {/* 알람 통계 (안전센서표준체계) */}
      <div className="grid grid-cols-3 gap-3 p-4" style={{ backgroundColor: '#f9fafb' }}>
        <div
          className="p-3 rounded-lg shadow-sm border-l-4 border-red-500"
          style={{ backgroundColor: '#ffffff' }}
        >
          <div className="text-red-600 font-bold text-2xl">{sheStats?.criticalAlarms ?? 0}</div>
          <div className="text-xs text-gray-600 mt-1">치명/중대</div>
        </div>
        <div
          className="p-3 rounded-lg shadow-sm border-l-4 border-yellow-500"
          style={{ backgroundColor: '#ffffff' }}
        >
          <div className="text-yellow-600 font-bold text-2xl">{sheStats?.warningAlarms ?? 0}</div>
          <div className="text-xs text-gray-600 mt-1">주의/경미</div>
        </div>
        <div
          className="p-3 rounded-lg shadow-sm border-l-4 border-blue-500"
          style={{ backgroundColor: '#ffffff' }}
        >
          <div className="text-blue-600 font-bold text-2xl">{sheStats?.activeAlarms ?? 0}</div>
          <div className="text-xs text-gray-600 mt-1">총 활성 알람</div>
        </div>
      </div>

      {/* 최근 알람 목록 */}
      <div className="p-4 rounded-b-lg" style={{ backgroundColor: '#ffffff' }}>
        <div className="flex justify-between items-center mb-3">
          <h4 className="font-semibold text-gray-800">최근 알람</h4>
          {sheStats && (
            <span className="text-xs text-gray-500">
              마지막 업데이트:{' '}
              {new Date(sheStats.lastUpdate).toLocaleTimeString('ko-KR', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          )}
        </div>

        {!sheStats || sheStats.recentAlarms.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p className="text-sm">
              {!sheStats ? '활성화된 알람이 없습니다' : '활성화된 알람이 없습니다'}
            </p>
          </div>
        ) : (
          <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
            {sheStats.recentAlarms.map((alarm) => {
              const categoryInfo = getCategoryInfo(alarm.category);
              const severity = alarm.severity ?? (alarm.level === 'critical' ? '치명' : alarm.level === 'warning' ? '주의' : '정보');
              const levelColor =
                ['치명', '중대'].includes(severity)
                  ? 'border-red-500 bg-red-50'
                  : ['주의', '경미'].includes(severity)
                    ? 'border-yellow-500 bg-yellow-50'
                    : 'border-blue-500 bg-blue-50';

              const hasDetailPage =
                hasMonitoringPage &&
                (alarm.category === 'safety' || alarm.category === 'environment');
              const alarmTimeParam = alarm.timestamp
                ? `&alarmTime=${new Date(alarm.timestamp).toTimeString().slice(0, 5)}`
                : '';
              const detailHref =
                alarm.category === 'safety'
                  ? `/workplace/site5/safety?alarmId=${alarm.id}${alarmTimeParam}`
                  : alarm.category === 'environment'
                    ? `/workplace/site5/environment/electricity?alarmId=${alarm.id}${alarmTimeParam}`
                    : '';

              const alarmContent = (
                <>
                  <div className="flex items-start justify-between mb-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <categoryInfo.Icon size={18} color={categoryInfo.iconColor} />
                      <span className={`text-xs font-semibold ${categoryInfo.color}`}>
                        {categoryInfo.label}
                      </span>
                      <span className="text-xs bg-gray-700 text-white px-2 py-0.5 rounded-full font-semibold">
                        {severity}
                      </span>
                      {alarm.currentStatus && (
                        <span className="text-xs text-gray-600">{alarm.currentStatus}</span>
                      )}
                    </div>
                  </div>
                  <div className="font-semibold text-gray-800 text-sm mb-1">{alarm.title}</div>
                  <div className="text-sm text-gray-600 mb-2">{alarm.description}</div>
                  <div className="flex justify-between items-center text-xs text-gray-500 flex-wrap gap-1">
                    <span>{alarm.location}</span>
                    {alarm.occurrenceCriteria && (
                      <span className="text-gray-500">{alarm.occurrenceCriteria}</span>
                    )}
                    <span>
                      {new Date(alarm.timestamp).toLocaleString('ko-KR', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                </>
              );

              return hasDetailPage && detailHref ? (
                <Link
                  key={alarm.id}
                  href={detailHref}
                  className={`block p-3 rounded-lg border-l-4 ${levelColor} transition-all hover:shadow-md cursor-pointer no-underline text-inherit`}
                >
                  {alarmContent}
                </Link>
              ) : (
                <div
                  key={alarm.id}
                  className={`block p-3 rounded-lg border-l-4 ${levelColor} transition-all`}
                >
                  {alarmContent}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 푸터 */}
      {/* <div className="px-4 py-3 rounded-b-lg" style={{ backgroundColor: '#f9fafb' }}>
        <div className="flex justify-between items-center text-xs text-gray-600">
          <span>실시간 모니터링 시스템</span>
          <button className="text-blue-600 hover:text-blue-800 font-semibold">
            상세 보기 →
          </button>
        </div>
      </div> */}
    </div>
  );
}
