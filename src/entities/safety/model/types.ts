/** 심각도/위험도 (분류체계) */
export type SafetySeverity = '정보' | '주의' | '경미' | '중대' | '치명';

/** 현재상태 (분류체계) */
export type SafetyCurrentStatus = '발생중' | '인지됨' | '조치중' | '조치완료';

/** 발생기준 (분류체계) */
export type SafetyOccurrenceCriteria = '실시간' | '주기' | '사고기준';

export interface SafetyAlarmPoint {
  id: string;
  label: string;
  zoneId: string;
  x: number;
  y: number;
  value: number;
  unit: string;
  /** 심각도/위험도 */
  severity: SafetySeverity;
  /** 현재상태 */
  currentStatus?: SafetyCurrentStatus;
  /** 발생기준 */
  occurrenceCriteria?: SafetyOccurrenceCriteria;
  /** 위치 (STA#1 등) */
  location?: string;
}

export interface SafetyTrendDataPoint {
  time: string;
  [zoneId: string]: number | string;
}

export interface SafetyHistoryRecord {
  id: string;
  timestamp: string;
  zone: string;
  zoneId: string;
  value: number;
  unit: string;
  /** 심각도/위험도 */
  severity: SafetySeverity;
  /** 현재상태 */
  currentStatus: SafetyCurrentStatus;
  /** 발생기준 */
  occurrenceCriteria: SafetyOccurrenceCriteria;
  description: string;
}
