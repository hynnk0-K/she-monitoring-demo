export type LocationType =
  | 'headquarters'
  | 'factory'
  | 'research'
  | 'sales_office'
  | 'regional_office';

// SHE 알람 레벨 (하위호환)
export type SHEAlarmLevel = 'normal' | 'warning' | 'critical';

// SHE 알람 카테고리
export type SHEAlarmCategory = 'safety' | 'health' | 'environment';

/** 심각도 (안전센서표준체계) */
export type SHEAlarmSeverity = '정보' | '주의' | '경미' | '중대' | '치명';

/** 현재상태 (안전센서표준체계) */
export type SHEAlarmCurrentStatus = '발생중' | '인지됨' | '조치중' | '조치완료';

/** 발생기준 (안전센서표준체계) */
export type SHEAlarmOccurrenceCriteria = '실시간' | '주기' | '사고기준';

// SHE 알람 정보
export interface SHEAlarm {
  id: string;
  level: SHEAlarmLevel;
  category: SHEAlarmCategory;
  title: string;
  description: string;
  timestamp: Date;
  location: string;
  resolved: boolean;
  /** 심각도/위험도 (안전센서표준체계) */
  severity?: SHEAlarmSeverity;
  /** 현재상태 */
  currentStatus?: SHEAlarmCurrentStatus;
  /** 발생기준 */
  occurrenceCriteria?: SHEAlarmOccurrenceCriteria;
}

// SHE 통계 정보
export interface SHEStats {
  activeAlarms: number;
  criticalAlarms: number;
  warningAlarms: number;
  /** 치명+중대 알람 수 (안전센서표준체계) */
  fatalSevereAlarms?: number;
  /** 주의+경미 알람 수 */
  cautionModerateAlarms?: number;
  recentAlarms: SHEAlarm[];
  lastUpdate: Date;
}

export interface Location {
  id: string;
  name: string;
  nameKo?: string;
  type: LocationType;
  country: string;
  city: string;
  region?: string;
  address?: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  zoomLevel?: number;
  contact?: {
    phone?: string;
    fax?: string;
  };
  description?: string;
  capacity?: string;
  established?: number;
  specialty?: string[];
  image?: string;
  subLocations?: Location[];
  sheStats?: SHEStats;
}

export interface LocationGroup {
  region: string;
  locations: Location[];
}
