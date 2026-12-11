'use client';

import React from 'react';
import {
  Alert,
  Box,
  Card,
  CardContent,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { MainLayout } from '@/widgets/main-layout/ui/MainLayout';
import { WorkplacePageLayout } from '@/widgets/main-layout/ui/WorkplacePageLayout';
import { findMenuItemPathByHref, sidebarMenuItems } from '@/shared/config/menu';
import PerceivedTemperatureView from '@/features/factory-environment-overview/ui/PerceivedTemperatureView';
import {
  getWorkplaceSubmenuData,
  type CategorySlug,
  type PlantSlug,
} from '@/entities/monitoring/model/workplaceMockData';

const validPlants: PlantSlug[] = ['site1', 'site2', 'site3', 'site4', 'site5'];
const validCategories: CategorySlug[] = [
  'safety',
  'environment',
  'health',
  'alarm-history',
  'trend-chart',
];

const toneColor = {
  normal: '#334155',
  warning: '#f59e0b',
  critical: '#ef4444',
};

interface PageProps {
  params: {
    plant: string;
    category: string;
  };
}

export default function WorkplaceSubmenuPage({ params }: PageProps) {
  const plant = params.plant as PlantSlug;
  const category = params.category as CategorySlug;
  const href = `/workplace/${params.plant}/${params.category}`;
  const breadcrumbPath = findMenuItemPathByHref(sidebarMenuItems, href) ?? [];

  if (!validPlants.includes(plant) || !validCategories.includes(category)) {
    return (
      <MainLayout>
        <WorkplacePageLayout breadcrumbPath={breadcrumbPath}>
          <Alert severity="warning">지원되지 않는 경로입니다.</Alert>
        </WorkplacePageLayout>
      </MainLayout>
    );
  }

  const data = getWorkplaceSubmenuData(plant, category);
  const plantFilterMap: Record<PlantSlug, 'plant1' | 'plant2' | 'plant3' | 'plant4' | 'plant5'> = {
    site1: 'plant1',
    site2: 'plant2',
    site3: 'plant3',
    site4: 'plant4',
    site5: 'plant5',
  };

  if (category === 'environment') {
    return (
      <MainLayout>
        <WorkplacePageLayout breadcrumbPath={breadcrumbPath}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, minHeight: 0, flex: 1 }}>
            <Typography sx={{ fontSize: 16, fontWeight: 700, color: '#002c5f' }}>
              {plant.replace('site', '제조') + '공장'} 환경 - 체감온도 모니터링
            </Typography>
            <Box sx={{ minHeight: 0, flex: 1 }}>
              <PerceivedTemperatureView plantFilter={plantFilterMap[plant]} />
            </Box>
          </Box>
        </WorkplacePageLayout>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <WorkplacePageLayout breadcrumbPath={breadcrumbPath}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, minHeight: 0, flex: 1 }}>
          <Typography sx={{ fontSize: 16, fontWeight: 700, color: '#002c5f' }}>
            {data.title}
          </Typography>
          <Typography sx={{ fontSize: 12, color: '#64748b' }}>{data.subtitle}</Typography>

          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 1.2 }}>
            {data.metrics.map((metric) => (
              <Card key={metric.label} variant="outlined" sx={{ borderColor: '#e2e8f0' }}>
                <CardContent sx={{ py: 1.2 }}>
                  <Typography sx={{ fontSize: 11, color: '#64748b', mb: 0.4 }}>
                    {metric.label}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 17,
                      fontWeight: 700,
                      color: toneColor[metric.tone ?? 'normal'],
                    }}
                  >
                    {metric.value}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>

          <Card variant="outlined" sx={{ minHeight: 0, flex: 1 }}>
            <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 1.2, minHeight: 0 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography sx={{ fontWeight: 700, fontSize: 14 }}>수집 데이터 상세</Typography>
                <Chip label={`총 ${data.rows.length}건`} size="small" />
              </Box>
              <TableContainer
                sx={{ border: '1px solid #e5e7eb', borderRadius: 1.5, maxHeight: 540 }}
              >
                <Table stickyHeader size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700, backgroundColor: '#f8fafc' }}>
                        포인트
                      </TableCell>
                      <TableCell sx={{ fontWeight: 700, backgroundColor: '#f8fafc' }}>
                        필드
                      </TableCell>
                      <TableCell sx={{ fontWeight: 700, backgroundColor: '#f8fafc' }}>값</TableCell>
                      <TableCell sx={{ fontWeight: 700, backgroundColor: '#f8fafc' }}>
                        상태
                      </TableCell>
                      <TableCell sx={{ fontWeight: 700, backgroundColor: '#f8fafc' }}>
                        갱신시각
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {data.rows.map((row) => (
                      <TableRow key={`${row.point}-${row.field}`}>
                        <TableCell>{row.point}</TableCell>
                        <TableCell>{row.field}</TableCell>
                        <TableCell>{row.value}</TableCell>
                        <TableCell sx={{ color: toneColor[row.status], fontWeight: 700 }}>
                          {row.status === 'critical'
                            ? '위험'
                            : row.status === 'warning'
                              ? '주의'
                              : '정상'}
                        </TableCell>
                        <TableCell>{row.updatedAt}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Box>
      </WorkplacePageLayout>
    </MainLayout>
  );
}
