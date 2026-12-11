'use client';

import React from 'react';
import { Box, Typography, Chip } from '@mui/material';
import { TriangleAlert, Cross, Sprout, Ellipsis } from 'lucide-react';
import type { SHEAlarm } from '@/entities/location/model/types';

const getCategoryInfo = (category: string) => {
  switch (category) {
    case 'safety':
      return { Icon: TriangleAlert, label: '안전', color: '#dc2626' };
    case 'health':
      return { Icon: Cross, label: '보건', color: '#2563eb' };
    case 'environment':
      return { Icon: Sprout, label: '환경', color: '#16a34a' };
    default:
      return { Icon: Ellipsis, label: '기타', color: '#6b7280' };
  }
};

interface AlarmDetailCardProps {
  alarm: SHEAlarm;
}

const severityColor: Record<string, string> = {
  정보: '#2563eb',
  주의: '#ca8a04',
  경미: '#d97706',
  중대: '#dc2626',
  치명: '#991b1b',
};

export function AlarmDetailCard({ alarm }: AlarmDetailCardProps) {
  const categoryInfo = getCategoryInfo(alarm.category);
  const severity =
    alarm.severity ??
    (alarm.level === 'critical' ? '치명' : alarm.level === 'warning' ? '주의' : '정보');
  const levelColor = severityColor[severity] ?? severityColor['정보'];

  return (
    <Box
      sx={{
        backgroundColor: 'white',
        borderRadius: 2,
        p: 3,
        boxShadow: 1,
        borderLeft: 4,
        borderLeftColor: levelColor,
        maxWidth: 600,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2, flexWrap: 'wrap' }}>
        <categoryInfo.Icon size={24} color={categoryInfo.color} />
        <Typography variant="subtitle1" sx={{ fontWeight: 600, color: categoryInfo.color }}>
          {categoryInfo.label}
        </Typography>
        <Chip
          label={severity}
          size="small"
          sx={{
            fontSize: 12,
            fontWeight: 600,
            backgroundColor: levelColor,
            color: 'white',
          }}
        />
        {alarm.currentStatus && (
          <Typography variant="body2" color="text.secondary">
            {alarm.currentStatus}
          </Typography>
        )}
      </Box>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5, color: '#002c5f' }}>
        {alarm.title}
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
        {alarm.description}
      </Typography>
      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <Typography variant="body2" color="text.secondary">
          위치: {alarm.location}
        </Typography>
        {alarm.occurrenceCriteria && (
          <Typography variant="body2" color="text.secondary">
            발생기준: {alarm.occurrenceCriteria}
          </Typography>
        )}
        <Typography variant="body2" color="text.secondary">
          발생 시각:{' '}
          {new Date(alarm.timestamp).toLocaleString('ko-KR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </Typography>
      </Box>
    </Box>
  );
}
