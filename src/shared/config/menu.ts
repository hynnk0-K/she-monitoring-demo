import type { LucideIcon } from 'lucide-react';
import { Factory } from 'lucide-react';

export interface MenuItem {
  id: string;
  label: string;
  icon?: LucideIcon;
  href?: string;
  /** 지도에서 해당 위치로 이동할 때 사용하는 location id (entities/location) */
  mapLocationId?: string;
  /** 화면이 없을 때 true (클릭 비활성화) */
  disabled?: boolean;
  children?: MenuItem[];
}

/** href로 메뉴 아이템 경로를 찾음 (루트부터 해당 아이템까지) */
export function findMenuItemPathByHref(
  items: MenuItem[],
  targetHref: string,
  path: MenuItem[] = []
): MenuItem[] | null {
  for (const item of items) {
    const newPath = [...path, item];
    if (item.href === targetHref) {
      return newPath;
    }
    if (item.children) {
      const found = findMenuItemPathByHref(item.children, targetHref, newPath);
      if (found) return found;
    }
  }
  return null;
}

/** pathname에 해당하는 메뉴까지 열어야 할 id 목록 반환 (부모 노드들) */
export function getOpenMenuItemIdsForPathname(
  items: MenuItem[],
  pathname: string,
  path: MenuItem[] = []
): string[] {
  let bestMatch: string[] = [];

  function visit(itemList: MenuItem[], currentPath: MenuItem[]) {
    for (const item of itemList) {
      const newPath = [...currentPath, item];
      if (item.href && (pathname === item.href || pathname.startsWith(item.href + '/'))) {
        const ids = newPath.filter((i) => i.children?.length).map((i) => i.id);
        if (ids.length >= bestMatch.length) bestMatch = ids;
      }
      if (item.children) {
        visit(item.children, newPath);
      }
    }
  }

  visit(items, []);
  return bestMatch;
}

/** mapLocationId에 해당하는 메뉴까지 열어야 할 id 목록 반환 */
export function getOpenMenuItemIdsForMapLocationId(
  items: MenuItem[],
  mapLocationId: string
): string[] {
  const path = findMenuItemPathByMapLocationId(items, mapLocationId);
  if (!path) return [];
  return path.filter((i) => i.children?.length).map((i) => i.id);
}

/** mapLocationId로 메뉴 아이템 경로를 찾음 (루트부터 해당 아이템까지) */
export function findMenuItemPathByMapLocationId(
  items: MenuItem[],
  mapLocationId: string,
  path: MenuItem[] = []
): MenuItem[] | null {
  for (const item of items) {
    const newPath = [...path, item];
    if (item.mapLocationId === mapLocationId) {
      return newPath;
    }
    if (item.children) {
      const found = findMenuItemPathByMapLocationId(item.children, mapLocationId, newPath);
      if (found) return found;
    }
  }
  return null;
}

/** 사이드바 상단 메뉴 (트리 구조) */
export const sidebarMenuItems: MenuItem[] = [
  {
    id: 'dashboard-workplace',
    label: '사업장',
    children: [
      {
        id: 'dashboard-workplace-site-group',
        label: '제조공장',
        mapLocationId: 'kr-factory-site',
        children: [
          {
            id: 'dashboard-workplace-site1',
            label: '제조1공장',
            href: '/',
            mapLocationId: 'kr-factory-site-plant1',
            children: [
              {
                id: 'dashboard-workplace-site1-safety',
                label: '안전',
                href: '/workplace/site1/safety',
              },
              {
                id: 'dashboard-workplace-site1-environment',
                label: '환경',
                href: '/workplace/site1/environment',
              },
              {
                id: 'dashboard-workplace-alarm-history',
                label: '알람 이력',
                href: '/workplace/site1/alarm-history',
              },
              {
                id: 'dashboard-workplace-trend-chart',
                label: '트렌드 차트',
                href: '/workplace/site1/trend-chart',
              },
            ],
          },
          {
            id: 'dashboard-workplace-site2',
            label: '제조2공장',
            href: '/',
            mapLocationId: 'kr-factory-site-plant2',
            children: [
              {
                id: 'dashboard-workplace-site2-safety',
                label: '안전',
                href: '/workplace/site2/safety',
              },
              {
                id: 'dashboard-workplace-site2-environment',
                label: '환경',
                href: '/workplace/site2/environment',
              },
              {
                id: 'dashboard-workplace-site2-health',
                label: '보건',
                href: '/workplace/site2/health',
              },
              {
                id: 'dashboard-workplace-alarm-history',
                label: '알람 이력',
                href: '/workplace/site2/alarm-history',
              },
              {
                id: 'dashboard-workplace-trend-chart',
                label: '트렌드 차트',
                href: '/workplace/site2/trend-chart',
              },
            ],
          },
          {
            id: 'dashboard-workplace-site3',
            label: '제조3공장',
            href: '/',
            mapLocationId: 'kr-factory-site-plant3',
            children: [
              {
                id: 'dashboard-workplace-site3-safety',
                label: '안전',
                href: '/workplace/site3/safety',
              },
              {
                id: 'dashboard-workplace-site3-environment',
                label: '환경',
                href: '/workplace/site3/environment',
              },
              {
                id: 'dashboard-workplace-site3-health',
                label: '보건',
                href: '/workplace/site3/health',
              },
              {
                id: 'dashboard-workplace-alarm-history',
                label: '알람 이력',
                href: '/workplace/site3/alarm-history',
              },
              {
                id: 'dashboard-workplace-trend-chart',
                label: '트렌드 차트',
                href: '/workplace/site3/trend-chart',
              },
            ],
          },
          {
            id: 'dashboard-workplace-site4',
            label: '제조4공장',
            href: '/',
            mapLocationId: 'kr-factory-site-plant4',
            children: [
              {
                id: 'dashboard-workplace-site4-safety',
                label: '안전',
                href: '/workplace/site4/safety',
              },
              {
                id: 'dashboard-workplace-site4-environment',
                label: '환경',
                href: '/workplace/site4/environment',
              },
              {
                id: 'dashboard-workplace-site4-health',
                label: '보건',
                href: '/workplace/site4/health',
              },
            ],
          },
          {
            id: 'dashboard-workplace-site5',
            label: '제조 5공장',
            href: '/',
            mapLocationId: 'kr-factory-site-plant5',
            children: [
              {
                id: 'dashboard-workplace-safety',
                label: '안전',
                children: [
                  {
                    id: 'dashboard-workplace-safety-fire',
                    label: '화재',
                    href: '/workplace/site5/safety',
                  },
                ],
              },
              { id: 'dashboard-workplace-health', label: '보건', href: '/workplace/site5/health' },
              {
                id: 'dashboard-workplace-environment',
                label: '환경',
                children: [
                  {
                    id: 'dashboard-workplace-environment-air',
                    label: '대기',
                    children: [
                      {
                        id: 'dashboard-workplace-environment-air-quality',
                        label: '대기질',
                        href: '/workplace/site5/environment',
                        children: [
                          {
                            id: 'dashboard-workplace-environment-electricity',
                            label: '적산전력량',
                            href: '/workplace/site5/environment/electricity',
                          },
                          {
                            id: 'dashboard-workplace-environment-power',
                            label: '전력',
                            disabled: true,
                          },
                          {
                            id: 'dashboard-workplace-environment-power-operation',
                            label: '전력가동',
                            disabled: true,
                          },
                        ],
                      },
                      {
                        id: 'dashboard-workplace-environment-stack-tms',
                        label: '굴뚝 TMS',
                        href: '/workplace/site5/environment/stack-tms',
                      },
                    ],
                  },
                  {
                    id: 'dashboard-workplace-environment-water',
                    label: '수질/수자원',
                    children: [
                      {
                        id: 'dashboard-workplace-environment-drainage-channel',
                        label: '배수로',
                        href: '/workplace/site5/environment/drainage-channel',
                      },
                      {
                        id: 'dashboard-workplace-environment-wastewater',
                        label: '폐수',
                        href: '/workplace/site5/environment/wastewater',
                      },
                      {
                        id: 'dashboard-workplace-environment-sewage-collection-tank',
                        label: '오수집수조',
                        href: '/workplace/site5/environment/sewage-collection-tank',
                      },
                      {
                        id: 'dashboard-workplace-environment-river-disaster-prevention',
                        label: '하천방재',
                        href: '/workplace/site5/environment/river-disaster-prevention',
                      },
                      {
                        id: 'dashboard-workplace-environment-cleaning-water',
                        label: '세정수',
                        href: '/workplace/site5/environment/cleaning-water',
                      },
                    ],
                  },
                  {
                    id: 'dashboard-workplace-environment-waste',
                    label: '폐기물',
                    children: [
                      {
                        id: 'dashboard-workplace-environment-waste-thinner',
                        label: '폐신나',
                        href: '/workplace/site5/environment/waste-thinner',
                      },
                      {
                        id: 'dashboard-workplace-environment-waste-cutting-oil',
                        label: '폐절삭유',
                        href: '/workplace/site5/environment/waste-cutting-oil',
                      },
                    ],
                  },
                  {
                    id: 'dashboard-workplace-environment-chemical-oil',
                    label: '화학물질/유류',
                    children: [
                      {
                        id: 'dashboard-workplace-environment-hazardous-chemicals',
                        label: '유해화학물질',
                        href: '/workplace/site5/environment/hazardous-chemicals',
                      },
                      {
                        id: 'dashboard-workplace-environment-cutting-oil',
                        label: '절삭유',
                        href: '/workplace/site5/environment/cutting-oil',
                      },
                      {
                        id: 'dashboard-workplace-environment-oil-detector',
                        label: '오일검출기',
                        href: '/workplace/site5/environment/oil-detector',
                      },
                    ],
                  },
                  {
                    id: 'dashboard-workplace-environment-energy',
                    label: '가스',
                    children: [
                      {
                        id: 'dashboard-workplace-environment-lng-flow-meter',
                        label: 'LNG유량계',
                        href: '/workplace/site5/environment/lng-flow-meter',
                      },
                    ],
                  },
                  {
                    id: 'dashboard-workplace-environment-weather',
                    label: '작업환경',
                    children: [
                      {
                        id: 'dashboard-workplace-environment-perceived-temperature',
                        label: '체감온도',
                        href: '/workplace/site/environment/perceived-temperature',
                      },
                    ],
                  },
                ],
              },
              {
                id: 'dashboard-workplace-alarm-history',
                label: '알람 이력',
                href: '/workplace/site5/alarm-history',
              },
              {
                id: 'dashboard-workplace-trend-chart',
                label: '트렌드 차트',
                href: '/workplace/site5/trend-chart',
              },
            ],
          },
        ],
      },
      {
        id: 'dashboard-workplace-site2-group',
        label: '제2공장',
        mapLocationId: 'kr-factory-site2',
        children: [],
      },
    ],
  },
];
