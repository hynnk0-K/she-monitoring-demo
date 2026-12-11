export type PlantSlug = 'site1' | 'site2' | 'site3' | 'site4' | 'site5';
export type CategorySlug = 'safety' | 'environment' | 'health' | 'alarm-history' | 'trend-chart';

export interface SummaryMetric {
  label: string;
  value: string;
  tone?: 'normal' | 'warning' | 'critical';
}

export interface DetailRow {
  point: string;
  field: string;
  value: string;
  status: 'normal' | 'warning' | 'critical';
  updatedAt: string;
}

export interface WorkplaceSubmenuData {
  title: string;
  subtitle: string;
  metrics: SummaryMetric[];
  rows: DetailRow[];
}

const plantNameMap: Record<PlantSlug, string> = {
  site1: '제조1공장',
  site2: '제조2공장',
  site3: '제조3공장',
  site4: '제조4공장',
  site5: '제조 5공장',
};

const categoryNameMap: Record<CategorySlug, string> = {
  safety: '안전',
  environment: '환경',
  health: '보건',
  'alarm-history': '알람 이력',
  'trend-chart': '트렌드 차트',
};

function toneByStatus(status: DetailRow['status']): SummaryMetric['tone'] {
  if (status === 'critical') return 'critical';
  if (status === 'warning') return 'warning';
  return 'normal';
}

function makeRows(plant: PlantSlug, category: CategorySlug): DetailRow[] {
  const seed = Number(plant.slice(-1));
  const baseTime = `2026-04-29 10:2${seed}:`;
  const byCategory: Record<CategorySlug, DetailRow[]> = {
    safety: [
      {
        point: `화재감지기-${seed}A`,
        field: 'SMOKE_PPM',
        value: `${28 + seed} ppm`,
        status: 'normal',
        updatedAt: `${baseTime}03`,
      },
      {
        point: `가스감지-${seed}B`,
        field: 'VOC',
        value: `${41 + seed * 2} ppm`,
        status: seed % 2 ? 'warning' : 'normal',
        updatedAt: `${baseTime}11`,
      },
      {
        point: `피난유도-${seed}C`,
        field: 'STATUS',
        value: '정상',
        status: 'normal',
        updatedAt: `${baseTime}18`,
      },
      {
        point: `소화설비-${seed}D`,
        field: 'PUMP_STATE',
        value: seed === 5 ? '점검 필요' : 'RUN',
        status: seed === 5 ? 'critical' : 'normal',
        updatedAt: `${baseTime}25`,
      },
    ],
    environment: [
      {
        point: `대기질-${seed}01`,
        field: 'PM10',
        value: `${32 + seed} ug/m3`,
        status: 'normal',
        updatedAt: `${baseTime}05`,
      },
      {
        point: `굴뚝TMS-${seed}02`,
        field: 'NOx',
        value: `${17 + seed}.2 ppm`,
        status: seed === 3 ? 'warning' : 'normal',
        updatedAt: `${baseTime}10`,
      },
      {
        point: `폐수-${seed}03`,
        field: 'FLOW',
        value: `${110 + seed * 8} m3/h`,
        status: 'normal',
        updatedAt: `${baseTime}16`,
      },
      {
        point: `적산전력량-${seed}04`,
        field: 'D11_DWORD',
        value: `${930 + seed * 120} kWh`,
        status: seed >= 4 ? 'warning' : 'normal',
        updatedAt: `${baseTime}22`,
      },
    ],
    health: [
      {
        point: `작업환경-${seed}A`,
        field: 'WBGT',
        value: `${25 + seed * 0.4} C`,
        status: seed >= 4 ? 'warning' : 'normal',
        updatedAt: `${baseTime}06`,
      },
      {
        point: `소음-${seed}B`,
        field: 'DB',
        value: `${78 + seed} dB`,
        status: seed === 3 ? 'warning' : 'normal',
        updatedAt: `${baseTime}13`,
      },
      {
        point: `분진-${seed}C`,
        field: 'PM2.5',
        value: `${14 + seed} ug/m3`,
        status: 'normal',
        updatedAt: `${baseTime}19`,
      },
      {
        point: `근로자계측-${seed}D`,
        field: 'HEART_RATE',
        value: `${71 + seed} bpm`,
        status: 'normal',
        updatedAt: `${baseTime}26`,
      },
    ],
    'alarm-history': [
      {
        point: `알람-${seed}-001`,
        field: 'LEVEL',
        value: seed === 5 ? '중대' : '주의',
        status: seed === 5 ? 'critical' : 'warning',
        updatedAt: `${baseTime}04`,
      },
      {
        point: `알람-${seed}-002`,
        field: 'CATEGORY',
        value: categoryNameMap.environment,
        status: 'warning',
        updatedAt: `${baseTime}12`,
      },
      {
        point: `알람-${seed}-003`,
        field: 'ACK',
        value: '인지 완료',
        status: 'normal',
        updatedAt: `${baseTime}21`,
      },
    ],
    'trend-chart': [
      {
        point: `트렌드-${seed}-전력`,
        field: 'AVG_1H',
        value: `${1020 + seed * 90} kWh`,
        status: seed > 3 ? 'warning' : 'normal',
        updatedAt: `${baseTime}07`,
      },
      {
        point: `트렌드-${seed}-TMS`,
        field: 'AVG_1H',
        value: `${16 + seed}.1 ppm`,
        status: 'normal',
        updatedAt: `${baseTime}15`,
      },
      {
        point: `트렌드-${seed}-폐수`,
        field: 'AVG_1H',
        value: `${98 + seed * 5} m3/h`,
        status: 'normal',
        updatedAt: `${baseTime}27`,
      },
    ],
  };
  return byCategory[category];
}

export function getWorkplaceSubmenuData(
  plant: PlantSlug,
  category: CategorySlug
): WorkplaceSubmenuData {
  const plantName = plantNameMap[plant];
  const categoryName = categoryNameMap[category];
  const rows = makeRows(plant, category);
  const warningCount = rows.filter((r) => r.status === 'warning').length;
  const criticalCount = rows.filter((r) => r.status === 'critical').length;

  return {
    title: `${plantName} ${categoryName} 데이터`,
    subtitle: '실시간 표시',
    metrics: [
      {
        label: '수집 포인트',
        value: `${(rows.length * 37 + Number(plant.slice(-1)) * 23).toLocaleString()}개`,
      },
      { label: '정상', value: `${rows.length - warningCount - criticalCount}개` },
      { label: '주의', value: `${warningCount}개`, tone: warningCount ? 'warning' : 'normal' },
      { label: '위험', value: `${criticalCount}개`, tone: criticalCount ? 'critical' : 'normal' },
      { label: '온라인율', value: `${(98.1 - Number(plant.slice(-1)) * 0.2).toFixed(1)}%` },
    ],
    rows,
  };
}
