import type { LucideIcon } from 'lucide-react';
import { Thermometer, Wind, Zap, Flame } from 'lucide-react';

export type SensorItemStatus = 'normal' | 'warning' | 'critical';

export interface PlantSensorItem {
  id: string;
  name: string;
  status: SensorItemStatus;
  value?: string;
}

export type PlantCategory = 'temp' | 'gas' | 'electric' | 'fire';

export interface PlantCategoryStatus {
  category: PlantCategory;
  status: SensorItemStatus;
  detail: string;
}

export const PLANT_CATEGORY_CONFIG: Record<PlantCategory, { label: string; Icon: LucideIcon; color: string }> = {
  temp:     { label: '체감온도', Icon: Thermometer, color: '#f97316' },
  gas:      { label: '유해가스', Icon: Wind,        color: '#a855f7' },
  electric: { label: '전기기준', Icon: Zap,         color: '#84cc16' },
  fire:     { label: '방재설비', Icon: Flame,        color: '#ef4444' },
};

const PLANT_CATEGORIES: Record<string, PlantCategoryStatus[]> = {
  'kr-factory-site-plant1': [
    { category: 'temp', status: 'warning', detail: '경고 2건' },
    { category: 'gas', status: 'normal', detail: '정상' },
    { category: 'electric', status: 'normal', detail: '정상' },
    { category: 'fire', status: 'warning', detail: '경고 1건' },
  ],
  'kr-factory-site-plant2': [
    { category: 'temp', status: 'warning', detail: '경고 1건' },
    { category: 'gas', status: 'normal', detail: '정상' },
    { category: 'electric', status: 'normal', detail: '정상' },
    { category: 'fire', status: 'normal', detail: '정상' },
  ],
  'kr-factory-site-plant3': [
    { category: 'temp', status: 'warning', detail: '통신오류 1건' },
    { category: 'gas', status: 'normal', detail: '정상' },
    { category: 'electric', status: 'normal', detail: '정상' },
    { category: 'fire', status: 'normal', detail: '정상' },
  ],
  'kr-factory-site-plant4': [
    { category: 'temp', status: 'normal', detail: '정상' },
    { category: 'gas', status: 'normal', detail: '정상' },
    { category: 'electric', status: 'normal', detail: '정상' },
    { category: 'fire', status: 'normal', detail: '정상' },
  ],
  'kr-factory-site-plant5': [
    { category: 'temp', status: 'warning', detail: '경고 1건' },
    { category: 'gas', status: 'warning', detail: '경고 1건' },
    { category: 'electric', status: 'critical', detail: '위험 2건' },
    { category: 'fire', status: 'critical', detail: '위험 1건' },
  ],
  'kr-factory-site-material': [
    { category: 'temp', status: 'warning', detail: '경고 2건' },
    { category: 'gas', status: 'normal', detail: '정상' },
    { category: 'electric', status: 'normal', detail: '정상' },
    { category: 'fire', status: 'normal', detail: '정상' },
  ],
  'kr-factory-site-transmission': [
    { category: 'temp', status: 'normal', detail: '정상' },
    { category: 'gas', status: 'normal', detail: '정상' },
    { category: 'electric', status: 'normal', detail: '정상' },
    { category: 'fire', status: 'normal', detail: '정상' },
  ],
  'kr-factory-site-seat': [
    { category: 'temp', status: 'normal', detail: '정상' },
    { category: 'gas', status: 'normal', detail: '정상' },
    { category: 'electric', status: 'normal', detail: '정상' },
    { category: 'fire', status: 'normal', detail: '정상' },
  ],
};

const DEFAULT_CATEGORIES: PlantCategoryStatus[] = [
  { category: 'temp', status: 'normal', detail: '정상' },
  { category: 'gas', status: 'normal', detail: '정상' },
  { category: 'electric', status: 'normal', detail: '정상' },
  { category: 'fire', status: 'normal', detail: '정상' },
];

export const getPlantCategoryStatuses = (plantId: string): PlantCategoryStatus[] =>
  PLANT_CATEGORIES[plantId] ?? DEFAULT_CATEGORIES;

export const getWorstStatus = (statuses: PlantCategoryStatus[]): SensorItemStatus => {
  if (statuses.some((s) => s.status === 'critical')) return 'critical';
  if (statuses.some((s) => s.status === 'warning')) return 'warning';
  return 'normal';
};

export const getStatusColor = (status: SensorItemStatus): string => {
  if (status === 'critical') return '#ef4444';
  if (status === 'warning') return '#f59e0b';
  return '#22c55e';
};

export const getStatusLabel = (status: SensorItemStatus): string => {
  if (status === 'critical') return '위험';
  if (status === 'warning') return '경고';
  return '정상';
};

// Legacy: kept for compatibility with existing sensor-item based views
export const getPlantSensorItems = (plantId: string): PlantSensorItem[] => {
  const fallback: PlantSensorItem[] = [
    { id: 'river-disaster', name: '하천 방재 설비 운영현황', status: 'normal', value: '정상' },
    { id: 'lng-usage', name: 'LNG 사용현황', status: 'normal', value: '정상' },
    { id: 'air-quality', name: '대기질 운영현황', status: 'normal', value: '정상' },
  ];

  const map: Record<string, PlantSensorItem[]> = {
    'kr-factory-site-plant1': [
      { id: 'river-disaster', name: '하천 방재 설비 운영현황', status: 'warning', value: '주의' },
      { id: 'lng-usage', name: 'LNG 사용현황', status: 'normal', value: '정상' },
      { id: 'oil-detector', name: '오일검출기 운영현황', status: 'normal', value: '정상' },
    ],
    'kr-factory-site-plant2': [
      { id: 'river-disaster', name: '하천 방재 설비 운영현황', status: 'normal', value: '정상' },
      { id: 'lng-usage', name: 'LNG 사용현황', status: 'normal', value: '정상' },
      { id: 'drainage', name: '배수로 운영현황', status: 'normal', value: '정상' },
    ],
    'kr-factory-site-plant3': [
      { id: 'river-disaster', name: '하천 방재 설비 운영현황', status: 'normal', value: '정상' },
      { id: 'lng-usage', name: 'LNG 사용현황', status: 'warning', value: '주의' },
      { id: 'stack-tms', name: '굴뚝 TMS 운영현황', status: 'normal', value: '정상' },
    ],
    'kr-factory-site-plant4': [
      { id: 'river-disaster', name: '하천 방재 설비 운영현황', status: 'normal', value: '정상' },
      { id: 'lng-usage', name: 'LNG 사용현황', status: 'normal', value: '정상' },
      { id: 'wastewater', name: '폐수 운영현황', status: 'normal', value: '정상' },
    ],
    'kr-factory-site-plant5': [
      { id: 'river-disaster', name: '하천 방재 설비 운영현황', status: 'critical', value: '점검 필요' },
      { id: 'lng-usage', name: 'LNG 사용현황', status: 'warning', value: '주의' },
      { id: 'perceived-temp', name: '체감온도 운영현황', status: 'warning', value: '주의' },
    ],
  };

  return map[plantId] ?? fallback;
};
