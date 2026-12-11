import { PLANT5_SENSORS } from '@/entities/monitoring/model/plant5Sensors';
import { getPlantSensorItems } from '@/entities/monitoring/model/siteMonitoring';

/** 수집 데이터 1건 (태그/필드/값) */
export interface TelemetryRow {
  id: string;
  deviceLabel: string;
  tagOrPoint: string;
  field: string;
  value: string;
  time: string;
}

export interface PlantTelemetryBundle {
  plantId: string;
  lastUpdate: string;
  collectingPoints: number;
  onlineRatePercent: number;
  rows: TelemetryRow[];
}

const PLANT_SUFFIX: Record<string, string> = {
  'kr-factory-site-plant1': 'P1',
  'kr-factory-site-plant2': 'P2',
  'kr-factory-site-plant3': 'P3',
  'kr-factory-site-plant4': 'P4',
  'kr-factory-site-plant5': 'P5',
};

function padTime(h: number, m: number, s: number): string {
  const z = (n: number) => String(n).padStart(2, '0');
  return `${z(h)}:${z(m)}:${z(s)}`;
}

function mockRowsForPlant(plantId: string): TelemetryRow[] {
  const sfx = PLANT_SUFFIX[plantId] ?? 'PX';
  const items = getPlantSensorItems(plantId);
  const base = items.slice(0, 3).map((it, i) => ({
    id: `${plantId}-${it.id}`,
    deviceLabel: it.name,
    tagOrPoint: `TAG_${sfx}_${it.id.toUpperCase().slice(0, 6)}`,
    field: i === 0 ? 'D11_FLOAT' : i === 1 ? 'D12' : 'STATUS',
    value: it.value ?? (it.status === 'critical' ? '위험' : it.status === 'warning' ? '주의' : '정상'),
    time: padTime(9 + i, 12 + i * 3, 20 + i),
  }));

  const extra: TelemetryRow[] = [
    {
      id: `${plantId}-flow`,
      deviceLabel: '적산전력량(대표)',
      tagOrPoint: `DEV_${sfx}_ADDFLOW`,
      field: 'D11_DWORD(BA)',
      value: `${(420 + plantId.length * 37) % 200 + 800} kWh`,
      time: padTime(10, 1, 44),
    },
    {
      id: `${plantId}-dust`,
      deviceLabel: '집진기 압력',
      tagOrPoint: `WIRE_${sfx}_D10`,
      field: 'D13_FLOAT',
      value: `${(15 + (plantId.charCodeAt(plantId.length - 1) ?? 0) % 12) / 10} kPa`,
      time: padTime(10, 2, 8),
    },
  ];

  return [...base, ...extra];
}

export function getPlantTelemetry(plantId: string): PlantTelemetryBundle {
  if (plantId === 'kr-factory-site-plant5') {
    const rows: TelemetryRow[] = PLANT5_SENSORS.map((s) => ({
      id: `p5-${s.id}`,
      deviceLabel: s.label,
      tagOrPoint: s.id,
      field: '측정값',
      value: s.value,
      time: '10:04:18',
    }));
    rows.push(
      {
        id: 'p5-tms',
        deviceLabel: '굴뚝 TMS (NOx)',
        tagOrPoint: 'TMS-U5-01',
        field: 'D11_FLOAT',
        value: '18.2 ppm',
        time: '10:04:52',
      },
      {
        id: 'p5-waste',
        deviceLabel: '폐수 유량',
        tagOrPoint: 'WW-U5-A1',
        field: 'D12',
        value: '124 m³/h',
        time: '10:05:01',
      }
    );
    return {
      plantId,
      lastUpdate: '2026-01-08 10:05:12',
      collectingPoints: 727,
      onlineRatePercent: 99.1,
      rows: rows.slice(0, 24),
    };
  }

  const n = plantId.endsWith('1')
    ? 1
    : plantId.endsWith('2')
      ? 2
      : plantId.endsWith('3')
        ? 3
        : plantId.endsWith('4')
          ? 4
          : 0;

  const collectingPoints = 180 + n * 95 + (plantId.length % 7) * 12;
  const onlineRatePercent = 97.2 + n * 0.35 - (n % 2) * 0.8;

  return {
    plantId,
    lastUpdate: '2026-01-08 10:03:48',
    collectingPoints,
    onlineRatePercent: Math.min(99.9, Math.round(onlineRatePercent * 10) / 10),
    rows: mockRowsForPlant(plantId),
  };
}

export function getSiteFactoryTelemetryTotals(plantIds: string[]): {
  totalCollectingPoints: number;
  avgOnlinePercent: number;
  lastUpdate: string;
} {
  const bundles = plantIds.map(getPlantTelemetry);
  const totalCollectingPoints = bundles.reduce((a, b) => a + b.collectingPoints, 0);
  const avgOnlinePercent =
    Math.round((bundles.reduce((a, b) => a + b.onlineRatePercent, 0) / bundles.length) * 10) / 10;
  return {
    totalCollectingPoints,
    avgOnlinePercent,
    lastUpdate: bundles[0]?.lastUpdate ?? '—',
  };
}
