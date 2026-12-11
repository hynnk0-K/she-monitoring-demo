export interface SitePlantDetailSummary {
  warning: string;
  location: string;
  keyEquipments: string[];
  tempEquipmentCount: number;
}

export const SITE_PLANT_DETAIL_SUMMARY: Record<string, SitePlantDetailSummary> = {
  'kr-factory-site-plant1': {
    warning: '도장라인 체감온도 상승',
    location: '1공장 도장동 B라인',
    keyEquipments: ['체감온도 센서 #4', '집진기 전력계 #2', '화재감지 A-03'],
    tempEquipmentCount: 9,
  },
  'kr-factory-site-plant2': {
    warning: '도장 VOC 농도 주의',
    location: '2공장 도포시설 구역',
    keyEquipments: ['VOC 센서 #2', '배수로 유량계 #1', '폐수 pH 센서 #3'],
    tempEquipmentCount: 7,
  },
  'kr-factory-site-plant3': {
    warning: '체감온도 통신 불안정',
    location: '3공장 조립 2라인',
    keyEquipments: ['체감온도 센서 #2', 'LNG 유량계 #5', '굴뚝 TMS #2'],
    tempEquipmentCount: 8,
  },
  'kr-factory-site-plant4': {
    warning: '현재 이상 없음',
    location: '4공장 전체',
    keyEquipments: ['체감온도 센서 #1', '폐수 유량계 #2', '절삭유 탱크 온도계 #1'],
    tempEquipmentCount: 6,
  },
  'kr-factory-site-plant5': {
    warning: '절삭유/하천방재 설비 주의',
    location: '5공장 가공라인 B / 남측 배수구역',
    keyEquipments: ['체감온도 센서 #5', '절삭유 탱크 #2', '우수펌프 #2', 'LNG 유량계 #11'],
    tempEquipmentCount: 49,
  },
};

export const SITE_FACTORY_CATEGORY_HIGHLIGHTS = [
  { category: '대기', detail: '적산전력량 집계반 #3 / 도장동 2층', status: 'warning' as const },
  { category: '수질/수자원', detail: '우수펌프 #2 / 남측 배수구역', status: 'warning' as const },
  { category: '가스', detail: 'LNG 유량계 #11 / 유틸리티실', status: 'normal' as const },
  { category: '작업환경', detail: '체감온도 센서 #5 / 5공장 조립라인', status: 'warning' as const },
];

