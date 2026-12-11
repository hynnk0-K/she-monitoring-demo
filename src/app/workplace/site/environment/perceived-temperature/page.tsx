'use client';

import React from 'react';
import { Typography } from '@mui/material';
import { MainLayout } from '@/widgets/main-layout/ui/MainLayout';
import { WorkplacePageLayout } from '@/widgets/main-layout/ui/WorkplacePageLayout';
import type { MenuItem } from '@/shared/config/menu';
import PerceivedTemperatureView from '@/features/factory-environment-overview/ui/PerceivedTemperatureView';

const SCREEN_TITLE = '환경 - 제조공장 통합 체감온도 모니터링';

export default function SitePerceivedTemperaturePage() {
  const breadcrumbPath: MenuItem[] = [
    { id: 'dashboard-workplace', label: '사업장' },
    { id: 'dashboard-workplace-site-group', label: '제조공장' },
    { id: 'dashboard-workplace-environment', label: '환경' },
    { id: 'dashboard-workplace-environment-weather', label: '작업환경' },
    { id: 'dashboard-workplace-environment-perceived-temperature', label: '체감온도' },
  ];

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
            gap: 8,
          }}
        >
          <Typography
            sx={{
              fontSize: 16,
              fontWeight: 700,
              color: '#002c5f',
              flexShrink: 0,
              whiteSpace: 'nowrap',
            }}
          >
            {SCREEN_TITLE}
          </Typography>
          <div style={{ flex: 1, minHeight: 0 }}>
            <PerceivedTemperatureView />
          </div>
        </div>
      </WorkplacePageLayout>
    </MainLayout>
  );
}

