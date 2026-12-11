export type Plant5SensorCategory = 'temp' | 'gas' | 'electric' | 'fire' | 'env';
export type Plant5SensorStatus = 'normal' | 'warning' | 'danger';

export interface Plant5Sensor {
  id: string;
  label: string;
  category: Plant5SensorCategory;
  status: Plant5SensorStatus;
  lat: number;
  lng: number;
  value: string;
}

export const PLANT5_CATEGORY_CONFIG: Record<
  Plant5SensorCategory,
  { label: string; color: string }
> = {
  temp: { label: '체감온도', color: '#f97316' },
  gas: { label: '유해가스', color: '#a855f7' },
  electric: { label: '전기기준', color: '#84cc16' },
  fire: { label: '방재설비', color: '#ef4444' },
  env: { label: '환경설비', color: '#06b6d4' },
};

export const PLANT5_STATUS_CONFIG: Record<
  Plant5SensorStatus,
  { label: string; color: string }
> = {
  normal: { label: '정상', color: '#22c55e' },
  warning: { label: '경고', color: '#f59e0b' },
  danger: { label: '위험', color: '#ef4444' },
};

export const PLANT5_SENSORS: Plant5Sensor[] = [
  // 체감온도
  { id: 'T-001', label: '체감온도 #1 (도장동)', category: 'temp', status: 'warning', lat: 35.5326, lng: 129.3843, value: '32.3°C' },
  { id: 'T-002', label: '체감온도 #2 (조립동)', category: 'temp', status: 'normal', lat: 35.5333, lng: 129.3853, value: '29.1°C' },
  { id: 'T-003', label: '기상관측소', category: 'temp', status: 'normal', lat: 35.5347, lng: 129.3862, value: '맑음 23°C' },
  // 유해가스
  { id: 'G-001', label: '밀폐공간 #1 (도장동)', category: 'gas', status: 'normal', lat: 35.5322, lng: 129.3838, value: '정상' },
  { id: 'G-002', label: '밀폐공간 #2 (지하)', category: 'gas', status: 'normal', lat: 35.5335, lng: 129.388, value: '정상' },
  { id: 'G-003', label: '도장용제', category: 'gas', status: 'warning', lat: 35.534, lng: 129.3875, value: 'VOC 경고' },
  // 전기기준
  { id: 'E-001', label: '변압기 #1', category: 'electric', status: 'warning', lat: 35.5331, lng: 129.3858, value: '1,245 kWh' },
  { id: 'E-002', label: '배전반 A-1', category: 'electric', status: 'normal', lat: 35.5337, lng: 129.3867, value: '872 kWh' },
  { id: 'E-003', label: '변압기 #2', category: 'electric', status: 'danger', lat: 35.5345, lng: 129.3882, value: '1,580 kWh' },
  { id: 'E-004', label: '주 수전설비', category: 'electric', status: 'danger', lat: 35.5328, lng: 129.387, value: '2,100 kWh' },
  { id: 'E-005', label: '배전반 C-1', category: 'electric', status: 'normal', lat: 35.5351, lng: 129.3868, value: '1,350 kWh' },
  // 방재설비
  { id: 'F-001', label: '화재감지 A', category: 'fire', status: 'normal', lat: 35.5324, lng: 129.3848, value: '정상' },
  { id: 'F-002', label: '화재감지 B', category: 'fire', status: 'normal', lat: 35.5342, lng: 129.3878, value: '정상' },
  { id: 'F-003', label: '화재감지 C', category: 'fire', status: 'normal', lat: 35.535, lng: 129.3865, value: '정상' },
  { id: 'F-004', label: '하천 방재', category: 'fire', status: 'danger', lat: 35.5318, lng: 129.3862, value: '점검 필요' },
  // 환경설비
  { id: 'W-001', label: '폐수처리', category: 'env', status: 'normal', lat: 35.5321, lng: 129.387, value: 'BOD 정상' },
  { id: 'W-002', label: 'TMS 굴뚝', category: 'env', status: 'normal', lat: 35.5355, lng: 129.3855, value: '정상' },
];
