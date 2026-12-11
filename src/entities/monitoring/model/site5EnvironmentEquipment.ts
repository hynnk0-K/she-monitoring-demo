export interface Site5EnvironmentEquipmentItem {
  menuGroup: '대기' | '수질/수자원' | '폐기물' | '화학물질/유류' | '가스' | '작업환경';
  category: string;
  equipmentCount: number;
  collectingPoints: number;
  latestValue: string;
  status: 'normal' | 'warning' | 'critical';
  warningCount?: number;
  warningText?: string;
}

// 사용자 제공 엑셀(환경설비 장비 목록) 기준 수량을 메뉴 카테고리명에 맞게 정렬한 mock 데이터
export const SITE5_ENVIRONMENT_EQUIPMENT: Site5EnvironmentEquipmentItem[] = [
  {
    menuGroup: '대기',
    category: '대기질',
    equipmentCount: 7,
    collectingPoints: 42,
    latestValue: 'PM10 34 ug/m3',
    status: 'normal',
  },
  {
    menuGroup: '대기',
    category: '적산전력량',
    equipmentCount: 382,
    collectingPoints: 382,
    latestValue: '1,286 kWh',
    status: 'warning',
    warningCount: 1,
    warningText: '전력 집계반 #3 / 도장동 2층',
  },
  {
    menuGroup: '대기',
    category: '굴뚝 TMS',
    equipmentCount: 16,
    collectingPoints: 88,
    latestValue: 'NOx 18.2 ppm',
    status: 'normal',
  },
  {
    menuGroup: '수질/수자원',
    category: '배수로',
    equipmentCount: 7,
    collectingPoints: 21,
    latestValue: '유량 112 m3/h',
    status: 'normal',
  },
  {
    menuGroup: '수질/수자원',
    category: '폐수',
    equipmentCount: 29,
    collectingPoints: 116,
    latestValue: 'BOD 정상',
    status: 'normal',
  },
  {
    menuGroup: '수질/수자원',
    category: '오수집수조',
    equipmentCount: 12,
    collectingPoints: 33,
    latestValue: '수위 72%',
    status: 'normal',
  },
  {
    menuGroup: '수질/수자원',
    category: '하천방재',
    equipmentCount: 8,
    collectingPoints: 24,
    latestValue: '우수펌프 점검필요',
    status: 'warning',
    warningCount: 1,
    warningText: '우수펌프 #2 / 남측 배수구역',
  },
  {
    menuGroup: '수질/수자원',
    category: '세정수',
    equipmentCount: 10,
    collectingPoints: 30,
    latestValue: '압력 2.1 bar',
    status: 'normal',
  },
  {
    menuGroup: '폐기물',
    category: '폐신나',
    equipmentCount: 5,
    collectingPoints: 15,
    latestValue: '저장량 62%',
    status: 'normal',
  },
  {
    menuGroup: '폐기물',
    category: '폐절삭유',
    equipmentCount: 9,
    collectingPoints: 27,
    latestValue: '저장량 74%',
    status: 'normal',
  },
  {
    menuGroup: '화학물질/유류',
    category: '유해화학물질',
    equipmentCount: 22,
    collectingPoints: 71,
    latestValue: '누출감지 정상',
    status: 'normal',
  },
  {
    menuGroup: '화학물질/유류',
    category: '절삭유',
    equipmentCount: 58,
    collectingPoints: 174,
    latestValue: '온도 31.2 C',
    status: 'warning',
    warningCount: 1,
    warningText: '절삭유 탱크 #2 / 가공라인 B',
  },
  {
    menuGroup: '화학물질/유류',
    category: '오일검출기',
    equipmentCount: 1,
    collectingPoints: 4,
    latestValue: '검출 없음',
    status: 'normal',
  },
  {
    menuGroup: '가스',
    category: 'LNG유량계',
    equipmentCount: 144,
    collectingPoints: 288,
    latestValue: '1,922 Nm3/h',
    status: 'normal',
  },
  {
    menuGroup: '작업환경',
    category: '체감온도',
    equipmentCount: 49,
    collectingPoints: 49,
    latestValue: '32.3 C',
    status: 'warning',
    warningCount: 1,
    warningText: '체감온도 센서 #5 / 5공장 조립라인',
  },
];
