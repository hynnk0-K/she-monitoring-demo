import type { Location, LocationGroup } from './types';

// 한국 사업장 (5개):
// 양재 본사 (서울)
// 제조 공장 - 세계 최대 단일 공장
// 제2 공장 - 소나타/그랜저 생산
// 제3 공장 - 상용차 전문
// 연구소 기술연구소

export const koreaLocations: Location[] = [
  {
    id: 'kr-hq-yangjae',
    name: 'Yangjae Headquarters',
    nameKo: '양재 사옥',
    type: 'headquarters',
    country: 'South Korea',
    city: 'Seoul',
    region: '서울',
    address: '서울특별시 중구 산업로 10',
    coordinates: {
      lat: 37.464827,
      lng: 127.043059,
    },
    contact: {
      phone: '000-0000-0000',
      fax: '000-0000-0000',
    },
    description: 'Demo Manufacturing Co. main headquarters, relocated in December 2000',
    established: 2000,
  },
  {
    id: 'kr-hq-gangnam',
    name: 'Gangnam Headquarters',
    nameKo: '강남대로 사옥',
    type: 'headquarters',
    country: 'South Korea',
    city: 'Seoul',
    region: '서울',
    address: '서울특별시 중구 산업로 20',
    coordinates: {
      lat: 37.494171,
      lng: 127.03003,
    },
    contact: {
      phone: '000-0000-0000',
      fax: '000-0000-0000',
    },
    description: 'Demo Manufacturing Co. main headquarters, relocated in December 2023',
    established: 2023,
  },
  {
    id: 'kr-factory-site',
    name: 'Site Factory',
    nameKo: '제조공장',
    type: 'factory',
    country: 'South Korea',
    city: 'Site',
    region: '경상도',
    address: '산업광역시 북구 산업단지로 100',
    coordinates: {
      lat: 35.537071,
      lng: 129.383593,
    },
    contact: {
      phone: '000-0000-0000',
    },
    description: "World's largest single automobile factory with five assembly plants",
    capacity: '6,000 vehicles per day',
    specialty: ['Model A', 'Model B', 'Model C', 'Model D', 'Model E', 'Model F', 'Model G'],
    zoomLevel: 14,
    image: '/factory-site-layout.svg',
    // 전체 제조공장의 알람 통계 (모든 소공장의 알람을 합산)
    sheStats: {
      activeAlarms: 8,
      criticalAlarms: 2,
      warningAlarms: 6,
      recentAlarms: [],
      lastUpdate: new Date('2026-01-08T10:00:00'),
    },
    subLocations: [
      {
        id: 'kr-factory-site-plant1',
        name: 'Plant 1',
        nameKo: '1공장',
        type: 'factory',
        country: 'South Korea',
        city: 'Site',
        coordinates: { lat: 35.542858, lng: 129.380919 },
        description: '1공장',
        sheStats: {
          activeAlarms: 2,
          criticalAlarms: 0,
          warningAlarms: 2,
          recentAlarms: [
            {
              id: 'alarm-001',
              level: 'critical',
              category: 'safety',
              title: '연기 감지 알림',
              description: '3구역 용접라인 STA#1 연기 농도 85ppm - 중대 수준',
              timestamp: new Date('2026-01-08T09:30:00'),
              location: '1공장 3구역',
              resolved: false,
              severity: '중대',
              currentStatus: '조치중',
              occurrenceCriteria: '실시간',
            },
            {
              id: 'alarm-002',
              level: 'warning',
              category: 'environment',
              title: '적산전력량 주의 수준',
              description: '도장라인 적산전력량 1,180kWh - 주의 수준 도달',
              timestamp: new Date('2026-01-08T08:15:00'),
              location: '1공장 도장라인',
              resolved: false,
              severity: '주의',
              currentStatus: '인지됨',
              occurrenceCriteria: '실시간',
            },
          ],
          lastUpdate: new Date('2026-01-08T10:00:00'),
        },
      },
      {
        id: 'kr-factory-site-plant2',
        name: 'Plant 2',
        nameKo: '2공장',
        type: 'factory',
        country: 'South Korea',
        city: 'Site',
        coordinates: { lat: 35.554004, lng: 129.379473 },
        description: '2공장 조립라인',
        sheStats: {
          activeAlarms: 1,
          criticalAlarms: 0,
          warningAlarms: 1,
          recentAlarms: [],
          lastUpdate: new Date('2026-01-08T10:00:00'),
        },
      },
      {
        id: 'kr-factory-site-plant3',
        name: 'Plant 3',
        nameKo: '3공장',
        type: 'factory',
        country: 'South Korea',
        city: 'Site',
        coordinates: { lat: 35.551098, lng: 129.365642 },
        description: '3공장 조립라인',
        sheStats: {
          activeAlarms: 1,
          criticalAlarms: 0,
          warningAlarms: 1,
          recentAlarms: [
            {
              id: 'alarm-003',
              level: 'warning',
              category: 'health',
              title: '작업환경 소음도 경고',
              description: '조립 2라인 소음도가 85dB 초과',
              timestamp: new Date('2026-01-08T07:45:00'),
              location: '3공장 조립 2라인',
              resolved: false,
              severity: '주의',
              currentStatus: '조치중',
              occurrenceCriteria: '실시간',
            },
          ],
          lastUpdate: new Date('2026-01-08T10:00:00'),
        },
      },
      {
        id: 'kr-factory-site-plant4',
        name: 'Plant 4',
        nameKo: '4공장',
        type: 'factory',
        country: 'South Korea',
        city: 'Site',
        coordinates: { lat: 35.53857, lng: 129.386237 },
        description: '4공장 조립라인',
        sheStats: {
          activeAlarms: 0,
          criticalAlarms: 0,
          warningAlarms: 0,
          recentAlarms: [],
          lastUpdate: new Date('2026-01-08T10:00:00'),
        },
      },
      {
        id: 'kr-factory-site-plant5',
        name: 'Plant 5',
        nameKo: '5공장',
        type: 'factory',
        country: 'South Korea',
        city: 'Site',
        coordinates: { lat: 35.533716, lng: 129.389637 },
        description: '5공장 조립라인',
        sheStats: {
          activeAlarms: 4,
          criticalAlarms: 2,
          warningAlarms: 2,
          recentAlarms: [
            {
              id: 'alarm-004',
              level: 'critical',
              category: 'safety',
              title: '연기 감지 - 즉시 대응 필요',
              description: 'STA#6 연기 농도 125ppm 치명 수준 - 화재(연기) 모니터링',
              timestamp: new Date('2026-01-08T06:00:00'),
              location: '5공장 전체',
              resolved: false,
              severity: '치명',
              currentStatus: '발생중',
              occurrenceCriteria: '실시간',
            },
            {
              id: 'alarm-005',
              level: 'warning',
              category: 'environment',
              title: '적산전력량 경미 수준',
              description: 'C구역 배전반 C-1 적산전력량 1,350kWh - 기준선 초과',
              timestamp: new Date('2026-01-08T09:15:00'),
              location: 'C구역 (도장동)',
              resolved: false,
              severity: '경미',
              currentStatus: '인지됨',
              occurrenceCriteria: '실시간',
            },
            {
              id: 'alarm-006',
              level: 'warning',
              category: 'health',
              title: '분진 농도 증가',
              description: '연마 작업장 분진 농도가 권장치 초과',
              timestamp: new Date('2026-01-07T16:20:00'),
              location: '5공장 연마라인',
              resolved: false,
              severity: '주의',
              currentStatus: '인지됨',
              occurrenceCriteria: '주기',
            },
          ],
          lastUpdate: new Date('2026-01-08T10:00:00'),
        },
      },
    ],
  },
  {
    id: 'kr-factory-site2',
    name: 'Factory 2',
    nameKo: '제2공장',
    type: 'factory',
    country: 'South Korea',
    city: 'Site2',
    region: '충청도',
    address: '충청남도 제2산업단지로 200',
    coordinates: {
      lat: 36.849008,
      lng: 126.876203,
    },
    contact: {
      phone: '000-0000-0000',
    },
    description: 'Advanced automobile manufacturing plant specializing in mid-to-large sedans',
    capacity: '600,000 units per year',
    established: 1996,
    specialty: ['Model H', 'Model I', 'Engine X', 'Engine Y', 'Engine Z'],
    image: '/factory-site2-map-pc.avif',
  },
  {
    id: 'kr-factory-site3',
    name: 'Factory 3',
    nameKo: '제3공장',
    type: 'factory',
    country: 'South Korea',
    city: 'Site3',
    region: '전라도',
    address:
      '전라북도 제3산업단지로 300',
    coordinates: {
      lat: 35.950155,
      lng: 127.134434,
    },
    contact: {
      phone: '000-0000-0000',
    },
    description: "World's largest eco-friendly commercial vehicle production facility",
    capacity: '103,000 units per year',
    established: 1995,
    specialty: [
      'Large Trucks',
      'Buses',
      'CNG Hybrid Buses',
      'Hydrogen Fuel Cell Buses',
      'Electric Buses',
    ],
    image: '/factory-site3-map-pc.avif',
  },
  {
    id: 'kr-research-namyang',
    name: 'Namyang R&D Center',
    nameKo: '기술연구소',
    type: 'research',
    country: 'South Korea',
    city: 'Hwaseong',
    region: '경기도',
    address: '경기도 연구단지로 50',
    coordinates: {
      lat: 37.156867,
      lng: 126.815283,
    },
    contact: {
      phone: '000-0000-0000',
      fax: '000-0000-0000',
    },
    description:
      'Comprehensive technical research institute with driving test facilities and wind tunnel',
    specialty: [
      'Vehicle Design',
      'Engineering',
      'Testing',
      'Evaluation',
      'Passenger Vehicles',
      'RVs',
      'Commercial Vehicles',
    ],
  },
  {
    id: 'kr-research-yongin',
    name: 'Yongin E&D Center',
    nameKo: '용인 환경기술연구소',
    type: 'research',
    country: 'South Korea',
    city: 'Yongin',
    region: '경기도',
    address: '경기도 제2연구단지로 60',
    coordinates: {
      lat: 37.307604,
      lng: 127.135339,
    },
  },
];

// 한국 지역 정보
export const koreaRegions = [
  {
    id: 'seoul',
    name: '서울',
    center: { lat: 37.48, lng: 127.04 },
    zoom: 11,
  },
  {
    id: 'gyeonggi',
    name: '경기도',
    center: { lat: 37.23, lng: 127.0 },
    zoom: 9,
  },
  {
    id: 'gyeongsang',
    name: '경상도',
    center: { lat: 35.65, lng: 128.8 },
    zoom: 8,
  },
  {
    id: 'jeolla',
    name: '전라도',
    center: { lat: 35.82, lng: 127.11 },
    zoom: 9,
  },
  {
    id: 'chungcheong',
    name: '충청도',
    center: { lat: 36.64, lng: 127.49 },
    zoom: 9,
  },
];

// 글로벌 사업장 (14개):
// 북미: 미국 본사, 앨라배마 공장, 멕시코 공장
// 유럽: 독일 본사, 체코 공장, 영국 사무소
// 아시아 태평양: 중국, 인도, 일본, 호주
// 중동/아프리카: UAE 본사, 남아공
// 중남미: 브라질 공장

export const regions = [
  {
    id: 'korea',
    name: '대한민국',
    nameEn: 'South Korea',
    center: { lat: 36.5, lng: 127.5 },
    zoom: 7,
  },
  {
    id: 'north-america',
    name: '북미',
    nameEn: 'North America',
    center: { lat: 40.0, lng: -100.0 },
    zoom: 4,
  },
  {
    id: 'europe',
    name: '유럽',
    nameEn: 'Europe',
    center: { lat: 50.0, lng: 10.0 },
    zoom: 4,
  },
  {
    id: 'asia-pacific',
    name: '아시아 태평양',
    nameEn: 'Asia Pacific',
    center: { lat: 5.0, lng: 120.0 },
    zoom: 3.5,
  },
  {
    id: 'middle-east-africa',
    name: '중동 및 아프리카',
    nameEn: 'Middle East & Africa',
    center: { lat: 15.0, lng: 35.0 },
    zoom: 3,
  },
  {
    id: 'latin-america',
    name: '중남미',
    nameEn: 'Central & South America',
    center: { lat: -10.0, lng: -60.0 },
    zoom: 3,
  },
];

export const globalLocations: LocationGroup[] = [
  {
    region: 'North America',
    locations: [
      {
        id: 'na-usa-hq',
        name: 'Demo Motor America',
        nameKo: '데모 제조 미국법인',
        type: 'regional_office',
        country: 'United States',
        city: 'Fountain Valley',
        address: '10550 Talbert Avenue, Fountain Valley, CA 92708.',
        coordinates: {
          lat: 33.70061343936075,
          lng: -117.94351312817207,
        },
        description: 'North American headquarters',
      },
      {
        id: 'na-usa-alabama',
        name: 'Alabama Manufacturing Plant',
        nameKo: '앨라배마 공장',
        type: 'factory',
        country: 'United States',
        city: 'Montgomery',
        address: '700 Demo Boulevard, Montgomery, AL 36105',
        coordinates: {
          lat: 32.29610456071756,
          lng: -86.32825664990912,
        },
        description: 'Manufacturing facility in Alabama',
      },
      {
        id: 'na-usa-ellabell',
        name: 'Demo Manufacturing Group Metaplant America',
        nameKo: '데모 제조 메타플랜트 아메리카',
        type: 'factory',
        country: 'United States',
        city: 'Ellabell',
        address: '1500 Genesis Dr.Ellabell, GA 31308',
        coordinates: {
          lat: 32.16597218702823,
          lng: -81.44713303207517,
        },
        description: 'Demo Manufacturing Group Metaplant America',
      },
      {
        id: 'na-usa-sandiego',
        name: 'Demo Translead, Inc.',
        nameKo: '데모 트랜스리드',
        type: 'regional_office',
        country: 'United States',
        city: 'San Diego',
        address: '8880 Rio San Diego Drive, Suite #600, San Diego, CA 92108',
        coordinates: {
          lat: 32.77689728672903,
          lng: -117.13882165904403,
        },
        description: 'https://www.demotranslead.com',
      },
      {
        id: 'na-mexico-queretaro',
        name: 'Querétaro Plant',
        nameKo: '케레타로 공장',
        type: 'factory',
        country: 'Mexico',
        city: 'Querétaro',
        address: 'Querétaro, Mexico',
        coordinates: {
          lat: 20.5888,
          lng: -100.3899,
        },
        description: 'Manufacturing facility in Mexico',
      },
      {
        id: 'na-canada-ontario',
        name: 'Demo Auto Canada Corp.',
        nameKo: '데모 제조 캐나다법인',
        type: 'regional_office',
        country: 'Canada',
        city: 'Ontario',
        address: '75 Frontenac Drive, Markham, Ontario L3R 6H2, Canada',
        coordinates: {
          lat: 43.85179564686566,
          lng: -79.36021962982286,
        },
        description: 'http://www.democanada.com/',
      },
    ],
  },
  {
    region: 'Europe',
    locations: [
      {
        id: 'eu-germany-hq',
        name: 'Demo Motor Europe GmbH',
        nameKo: '데모 제조 유럽법인',
        type: 'regional_office',
        country: 'Germany',
        city: 'Offenbach',
        address: 'Kaiserleipromenade 5, D-63067, Offenbach, Germany',
        coordinates: {
          lat: 50.106386617983496,
          lng: 8.735810910920813,
        },
        description: 'https://www.demo.com/eu',
      },
      {
        id: 'eu-germany-deutschland',
        name: 'Demo Motor Deutschland GmbH',
        nameKo: '데모 제조 독일법인',
        type: 'regional_office',
        country: 'Germany',
        city: 'Offenbach',
        address: 'Kaiserleipromenade 5, D-63067, Offenbach, Germany',
        coordinates: {
          lat: 50.106386617983496,
          lng: 8.735810910920813,
        },
        description: 'https://www.demo.com/de',
      },
      {
        id: 'eu-germany-rüsselsheim',
        name: 'Demo Motor Europe Technical Center GmbH',
        nameKo: '데모 제조 유럽기술연구소',
        type: 'regional_office',
        country: 'Germany',
        city: 'Rüsselsheim',
        address: 'Demo-Platz 1, 65428 Rüsselsheim am Main',
        coordinates: {
          lat: 49.974035860664706,
          lng: 8.440307870198668,
        },
        description: 'Demo Motor Europe Technical Center GmbH',
      },
      {
        id: 'eu-czech-factory',
        name: 'Nošovice Manufacturing Plant',
        nameKo: '노쇼비체 공장',
        type: 'factory',
        country: 'Czech Republic',
        city: 'Nošovice',
        address: 'Nošovice, Czech Republic',
        coordinates: {
          lat: 49.6667,
          lng: 18.4667,
        },
        description: 'https://www.demo.cz',
      },
      {
        id: 'eu-czech-manufac',
        name: 'Demo Motor Manufacturing Czech s.r.o',
        nameKo: '데모 제조 체코공장',
        type: 'factory',
        country: 'Czech Republic',
        city: 'Nošovice',
        address: 'Průmyslová zóna Nošovice, Nižní Lhoty 700, 739 51, Czech Republic',
        coordinates: {
          lat: 49.66193997685124,
          lng: 18.44746684343396,
        },
        description: 'https://demo-motor.cz/',
      },
      {
        id: 'eu-uk-office',
        name: 'Demo Motor UK',
        nameKo: '데모 제조 영국법인',
        type: 'sales_office',
        country: 'United Kingdom',
        city: 'High Wycombe',
        address: 'High Wycombe, UK',
        coordinates: {
          lat: 51.6289,
          lng: -0.7482,
        },
        description: 'UK sales and operations office',
      },
    ],
  },
  {
    region: 'Asia Pacific',
    locations: [
      {
        id: 'ap-china-beijing',
        name: 'Beijing Demo Manufacturing Co.',
        nameKo: '베이징데모 제조',
        type: 'regional_office',
        country: 'China',
        city: 'Beijing',
        address: 'Beijing, China',
        coordinates: {
          lat: 39.9042,
          lng: 116.4074,
        },
        description: 'https://www.beijing-demo.com.cn/',
      },
      {
        id: 'ap-china-xiaoyun',
        name: 'Demo Manufacturing Group (China) LTD.',
        nameKo: '데모 제조 중국법인',
        type: 'regional_office',
        country: 'China',
        city: 'Xiaoyun',
        address:
          'Floor25, demo-motor Tower, No.38 Xiaoyun Road, Chaoyang District, Beijing, China (100027)',
        coordinates: {
          lat: 39.9555250333703,
          lng: 116.46300653934496,
        },
        description: 'https://www.demo.com.cn/',
      },
      {
        id: 'ap-india-chennai',
        name: 'Demo Motor India',
        nameKo: '데모 제조 인도법인',
        type: 'factory',
        country: 'India',
        city: 'Chennai',
        address: 'Chennai, Tamil Nadu, India',
        coordinates: {
          lat: 13.0827,
          lng: 80.2707,
        },
        description: 'India manufacturing and operations',
      },
      {
        id: 'ap-indonesia-asean-hq',
        name: 'Demo Motor ASEAN Headquarters',
        nameKo: '데모 제조 아세안 본부',
        type: 'regional_office',
        country: 'Indonesia',
        city: 'Jakarta',
        address:
          'Wisma Mulia, Lantai 25, Suite 2501, Jalan Jenderal Gatot Subroto No. 42, Kuningan Barat, Mampang Prapatan, Jakarta Selatan, DKI Jakarta, 12710, Indonesia',
        coordinates: {
          lat: -6.234912551502918,
          lng: 106.82344283022299,
        },
        description: 'Indonesia manufacturing and operations',
      },
      {
        id: 'ap-indonesia-jakarta',
        name: 'PT Demo Motors Indonesia',
        nameKo: 'PT 데모 제조 인도네시아',
        type: 'regional_office',
        country: 'Indonesia',
        city: 'Jakarta',
        address:
          'Wisma Mulia, Lantai 25, Suite 2501, Jalan Jenderal Gatot Subroto No. 42, Kuningan Barat, Mampang Prapatan, Jakarta Selatan, DKI Jakarta, 12710, Indonesia',
        coordinates: {
          lat: -6.234912551502918,
          lng: 106.82344283022299,
        },
        description: 'https://www.demo.com/id/en',
      },
      {
        id: 'ap-japan-yokohama',
        name: 'Demo Motor Japan',
        nameKo: '데모 제조 일본법인',
        type: 'sales_office',
        country: 'Japan',
        city: 'Yokohama',
        address: 'Yokohama, Japan',
        coordinates: {
          lat: 35.4437,
          lng: 139.638,
        },
        description: 'https://www.demo.com/jp',
      },
      {
        id: 'ap-japan-minatomirai',
        name: 'Demo Mobility Japan R&D Center',
        nameKo: '데모 모빌리티 재팬 연구소',
        type: 'sales_office',
        country: 'Japan',
        city: 'Minatomirai',
        address:
          'Minatomirai Center Bldg 16F, 3-6-1, Minatomirai, Nishi-Ku, Yokohama-City, Kanagawa 220-0012, Japan',
        coordinates: {
          lat: 35.45776811719589,
          lng: 139.633334482831,
        },
        description: 'https://www.demo.com/jp',
      },
      {
        id: 'ap-australia-sydney',
        name: 'Demo Manufacturing Co. Australia Pty Ltd.',
        nameKo: '데모 제조 호주법인',
        type: 'sales_office',
        country: 'Australia',
        city: 'Macquarie Park',
        address: 'Macquarie Park, NSW, Australia',
        coordinates: {
          lat: -33.7774,
          lng: 151.1206,
        },
        description: 'https://www.demo.com/au/en',
      },
    ],
  },
  {
    region: 'Middle East & Africa',
    locations: [
      {
        id: 'mea-uae-dubai',
        name: 'Demo Motor Middle East & Africa HQ',
        nameKo: '데모 제조 중동 및 아프리카 본부',
        type: 'regional_office',
        country: 'United Arab Emirates',
        city: 'Dubai',
        address: 'Dubai, UAE',
        coordinates: {
          lat: 25.2048,
          lng: 55.2708,
        },
        description: 'Middle East and Africa regional headquarters',
      },
      {
        id: 'mea-sa-johannesburg',
        name: 'Demo Automotive South Africa',
        nameKo: '데모 제조 남아프리카법인',
        type: 'sales_office',
        country: 'South Africa',
        city: 'Johannesburg',
        address: 'Johannesburg, South Africa',
        coordinates: {
          lat: -26.2041,
          lng: 28.0473,
        },
        description: 'South Africa operations',
      },
    ],
  },
  {
    region: 'Central & South America',
    locations: [
      {
        id: 'sa-brazil-piracicaba',
        name: 'Demo Motor Brazil',
        nameKo: '데모 제조 브라질법인',
        type: 'factory',
        country: 'Brazil',
        city: 'Piracicaba',
        address: 'Piracicaba, São Paulo, Brazil',
        coordinates: {
          lat: -22.7253,
          lng: -47.6492,
        },
        description: 'Brazil manufacturing facility',
      },
      {
        id: 'sa-argentina-olivos',
        name: 'Demo Motor Argentina S.A.',
        nameKo: '데모 제조 아르헨티나법인',
        type: 'regional_office',
        country: 'Argentina',
        city: 'Olivos',
        address: 'Demo Motor Argentina - Blas Parera, Olivos, Buenos Aires Province',
        coordinates: {
          lat: -34.51424536510048,
          lng: -58.51888683173078,
        },
        description: 'https://www.demo.com.ar/',
      },
    ],
  },
];

export const allLocations: Location[] = [
  ...koreaLocations,
  ...globalLocations.flatMap((group) => group.locations),
];

export const getLocationsByRegion = (regionId: string): Location[] => {
  switch (regionId) {
    case 'korea':
      return koreaLocations;
    case 'north-america':
      return globalLocations.find((g) => g.region === 'North America')?.locations || [];
    case 'europe':
      return globalLocations.find((g) => g.region === 'Europe')?.locations || [];
    case 'asia-pacific':
      return globalLocations.find((g) => g.region === 'Asia Pacific')?.locations || [];
    case 'middle-east-africa':
      return globalLocations.find((g) => g.region === 'Middle East & Africa')?.locations || [];
    case 'latin-america':
      return globalLocations.find((g) => g.region === 'Central & South America')?.locations || [];
    case 'all':
      return allLocations;
    default:
      return allLocations;
  }
};

// 국가별로 위치 정보를 그룹화
export interface CountryGroup {
  country: string;
  center: { lat: number; lng: number };
  locationCount: number;
  locations: Location[];
}

export const getCountriesByRegion = (regionId: string): CountryGroup[] => {
  const locations = getLocationsByRegion(regionId);
  const countryMap = new Map<string, Location[]>();

  // 국가별로 위치를 그룹화
  locations.forEach((location) => {
    const country = location.country;
    if (!countryMap.has(country)) {
      countryMap.set(country, []);
    }
    countryMap.get(country)!.push(location);
  });

  // CountryGroup 배열로 변환
  return Array.from(countryMap.entries()).map(([country, locs]) => {
    // 각 국가의 대표 위치 선택
    // headquarters나 regional_office가 있으면 그것을, 없으면 첫 번째 위치 사용
    const representativeLocation =
      locs.find((loc) => loc.type === 'headquarters') ||
      locs.find((loc) => loc.type === 'regional_office') ||
      locs[0];

    return {
      country,
      center: representativeLocation.coordinates,
      locationCount: locs.length,
      locations: locs,
    };
  });
};

// 한국 내 지역별로 위치 정보를 그룹화
export interface KoreaRegionGroup {
  region: string;
  center: { lat: number; lng: number };
  locationCount: number;
  locations: Location[];
}

export const getKoreaRegionGroups = (): KoreaRegionGroup[] => {
  const regionMap = new Map<string, Location[]>();

  // 지역별로 위치를 그룹화
  koreaLocations.forEach((location) => {
    const region = location.region || '기타';
    if (!regionMap.has(region)) {
      regionMap.set(region, []);
    }
    regionMap.get(region)!.push(location);
  });

  // KoreaRegionGroup 배열로 변환
  return Array.from(regionMap.entries()).map(([region, locs]) => {
    // 각 지역의 대표 위치 선택
    const representativeLocation = locs[0];

    // 지역 센터 찾기
    const regionInfo = koreaRegions.find((r) => r.name === region);
    const center = regionInfo ? regionInfo.center : representativeLocation.coordinates;

    return {
      region,
      center,
      locationCount: locs.length,
      locations: locs,
    };
  });
};

// 국가-지역 매핑 정보 자동 생성 (Single Source of Truth)
export const countryToRegionMap: Record<string, string> = (() => {
  const map: Record<string, string> = {};

  // 대한민국
  map['South Korea'] = 'korea';

  // 글로벌 지역
  globalLocations.forEach((group) => {
    const regionInfo = regions.find((r) => r.nameEn === group.region);
    if (regionInfo) {
      group.locations.forEach((loc) => {
        map[loc.country] = regionInfo.id;
      });
    }
  });

  return map;
})();

// Context 기반 함수들 - 동적 alarm 데이터를 위해 locations 배열을 받음
export const getLocationsByRegionWithData = (
  regionId: string,
  locations: Location[]
): Location[] => {
  // 한국 지역인 경우 Korea locations만 필터
  if (regionId === 'korea') {
    return locations.filter((loc) => loc.country === 'South Korea');
  }

  // 전체 보기
  if (regionId === 'all') {
    return locations;
  }

  // 특정 지역 - countryToRegionMap을 역으로 사용
  const countriesInRegion = Object.entries(countryToRegionMap)
    .filter(([_, region]) => region === regionId)
    .map(([country, _]) => country);

  return locations.filter((loc) => countriesInRegion.includes(loc.country));
};

export const getCountriesByRegionWithData = (
  regionId: string,
  locations: Location[]
): CountryGroup[] => {
  const regionLocations = getLocationsByRegionWithData(regionId, locations);
  const countryMap = new Map<string, Location[]>();

  // 국가별로 위치를 그룹화
  regionLocations.forEach((location) => {
    const country = location.country;
    if (!countryMap.has(country)) {
      countryMap.set(country, []);
    }
    countryMap.get(country)!.push(location);
  });

  // CountryGroup 배열로 변환
  return Array.from(countryMap.entries()).map(([country, locs]) => {
    // 각 국가의 대표 위치 선택
    const representativeLocation =
      locs.find((loc) => loc.type === 'headquarters') ||
      locs.find((loc) => loc.type === 'regional_office') ||
      locs[0];

    return {
      country,
      center: representativeLocation.coordinates,
      locationCount: locs.length,
      locations: locs,
    };
  });
};

export const getKoreaRegionGroupsWithData = (locations: Location[]): KoreaRegionGroup[] => {
  const koreaLocs = locations.filter((loc) => loc.country === 'South Korea');
  const regionMap = new Map<string, Location[]>();

  // 지역별로 위치를 그룹화
  koreaLocs.forEach((location) => {
    const region = location.region || '기타';
    if (!regionMap.has(region)) {
      regionMap.set(region, []);
    }
    regionMap.get(region)!.push(location);
  });

  // KoreaRegionGroup 배열로 변환
  return Array.from(regionMap.entries()).map(([region, locs]) => {
    // 각 지역의 대표 위치 선택
    const representativeLocation = locs[0];

    // 지역 센터 찾기
    const regionInfo = koreaRegions.find((r) => r.name === region);
    const center = regionInfo ? regionInfo.center : representativeLocation.coordinates;

    return {
      region,
      center,
      locationCount: locs.length,
      locations: locs,
    };
  });
};
