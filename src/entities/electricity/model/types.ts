/** 심각도/위험도 (분류체계) */
export type ElectricitySeverity = '정보' | '주의' | '경미' | '중대' | '치명';

/** 현재상태 (분류체계) */
export type ElectricityCurrentStatus = '발생중' | '인지됨' | '조치중' | '조치완료';

/** 발생기준 (분류체계) */
export type ElectricityOccurrenceCriteria = '실시간' | '주기' | '사고기준';

export interface ElectricityAlarmPoint {
  id: string;
  label: string;
  zoneId: string;
  x: number; // percentage (0-100)
  y: number; // percentage (0-100)
  value: number;
  unit: string;
  /** 심각도/위험도 */
  severity: ElectricitySeverity;
  /** 현재상태 */
  currentStatus?: ElectricityCurrentStatus;
  /** 발생기준 */
  occurrenceCriteria?: ElectricityOccurrenceCriteria;
  /** 수집장비 ID (장비ID_1 등) */
  equipmentId?: string;
}

export interface ElectricityTrendDataPoint {
  time: string;
  [zoneId: string]: number | string;
}

export interface ElectricityHistoryRecord {
  id: string;
  timestamp: string;
  zone: string;
  zoneId: string;
  value: number;
  unit: string;
  /** 심각도/위험도 */
  severity: ElectricitySeverity;
  /** 현재상태 */
  currentStatus: ElectricityCurrentStatus;
  /** 발생기준 */
  occurrenceCriteria: ElectricityOccurrenceCriteria;
  description: string;
}
