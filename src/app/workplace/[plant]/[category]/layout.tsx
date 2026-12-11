import type { ReactNode } from 'react';

const PLANTS = ['site1', 'site2', 'site3', 'site4', 'site5'] as const;
const CATEGORIES = [
  'safety',
  'environment',
  'health',
  'alarm-history',
  'trend-chart',
] as const;

/** 정적 내보내기(`output: 'export'`)용: 동적 세그먼트 조합 전부 사전 생성 */
export function generateStaticParams() {
  const params: { plant: string; category: string }[] = [];
  for (const plant of PLANTS) {
    for (const category of CATEGORIES) {
      params.push({ plant, category });
    }
  }
  return params;
}

export default function WorkplacePlantCategoryLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
