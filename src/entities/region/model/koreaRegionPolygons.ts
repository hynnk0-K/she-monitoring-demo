// 한국 지역별 폴리곤 좌표 데이터
// 실제 행정구역 경계를 간소화한 좌표입니다

export interface RegionPolygon {
  id: string;
  name: string;
  color: string;
  paths: { lat: number; lng: number }[];
}

export const koreaRegionPolygons: RegionPolygon[] = [
  {
    id: 'seoul',
    name: '서울',
    color: '#FF6B9D', // 핑크
    paths: [
      { lat: 37.7, lng: 126.76 },
      { lat: 37.7, lng: 127.18 },
      { lat: 37.42, lng: 127.18 },
      { lat: 37.42, lng: 126.76 },
    ],
  },
  {
    id: 'gyeonggi',
    name: '경기도',
    color: '#4DD4AC', // 연두색
    paths: [
      { lat: 38.3, lng: 126.4 },
      { lat: 38.3, lng: 127.6 },
      { lat: 37.0, lng: 127.6 },
      { lat: 37.0, lng: 126.4 },
    ],
  },
  {
    id: 'gyeongsang',
    name: '경상도',
    color: '#5DADE2', // 파란색
    paths: [
      { lat: 37.2, lng: 128.0 },
      { lat: 37.2, lng: 129.5 },
      { lat: 34.6, lng: 129.5 },
      { lat: 34.6, lng: 128.0 },
    ],
  },
  {
    id: 'jeolla',
    name: '전라도',
    color: '#C39BD3', // 보라색
    paths: [
      { lat: 36.5, lng: 126.2 },
      { lat: 36.5, lng: 127.6 },
      { lat: 34.3, lng: 127.6 },
      { lat: 34.3, lng: 126.2 },
    ],
  },
  {
    id: 'chungcheong',
    name: '충청도',
    color: '#F8B4D0', // 연핑크
    paths: [
      { lat: 37.5, lng: 126.2 },
      { lat: 37.5, lng: 128.0 },
      { lat: 36.0, lng: 128.0 },
      { lat: 36.0, lng: 126.2 },
    ],
  },
];
