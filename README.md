# SHE Monitoring Demo — Safety · Health · Environment Dashboard

산업 현장의 **안전(Safety) · 보건(Health) · 환경(Environment)** 데이터를 실시간으로 관제하는
웹 프론트엔드 데모입니다. 세계 지도에서 사업장을 선택하고, 공장 배치도 위의 센서 포인트와
실시간 알람·트렌드·이력을 탐색하는 흐름을 구현했습니다.

> **포트폴리오용 공개 데모입니다.** 실제 고객사·사업장 정보는 모두 제거했고, 지명·좌표·회사명·
> 도면 이미지는 중립적인 더미(Placeholder) 데이터로 대체했습니다. 화면에 보이는 모든 수치와
> 알람은 목업(mock) 데이터입니다.

---

## Tech Stack

- **Next.js 14** (App Router) · **React 18** · **TypeScript**
- **MUI 7** (@mui/material, emotion) · **Tailwind CSS 3**
- **Recharts 3** — 트렌드/파이 차트
- **@vis.gl/react-google-maps** — 지도 기반 사업장 탐색
- **Feature-Sliced Design** 아키텍처 (app / widgets / features / entities / shared)

## Architecture

레이어드 FSD 구조로 관심사를 분리했습니다.

```
src/
├─ app/         # Next.js 라우트 (App Router) + 전역 테마/폰트
├─ widgets/     # 지도·메인 레이아웃 등 조합 단위 UI
├─ features/    # 알람·안전/환경 모니터링·지역 선택 등 기능 단위
├─ entities/    # 도메인 모델 (location / monitoring / safety / electricity …) + mock 데이터
└─ shared/      # 공통 UI·설정·컨텍스트·유틸
```

## Features

- 세계 지도 → 지역 → 사업장 드릴다운 탐색
- 사업장별 **SHE 알람 패널** (치명/주의/활성 집계, 최근 알람 목록)
- **안전 - 화재** / **환경 - 대기질·적산전력량·체감온도·LNG 유량계** 모니터링 화면
- 공장 배치도 위 센서 포인트 선택 → 해당 구역 트렌드 차트·이력 테이블 필터링
- 알람 → 상세 화면 딥링크 연동 (alarmId/alarmTime 기반 포커스)
- 안전센서표준체계 기반 심각도/현재상태/발생기준 메타데이터

## Getting Started

```bash
npm install
npm run dev
# http://localhost:3000
```

### 지도 표시에 대하여

메인 화면의 지도는 Google Maps JavaScript API를 사용합니다. 지도를 실제로 렌더링하려면
본인의 API 키가 필요합니다.

```bash
# .env.local
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key_here
```

키가 없어도 빌드(`npm run build`)와 지도 외 모니터링 화면(차트·이력·배치도)은 정상 동작합니다.

## Scripts

| script | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 (localhost:3000) |
| `npm run build` | 프로덕션 빌드 |
| `npm run lint` | ESLint |
| `npm run format` | Prettier 포맷 |

## Notes

- `public/factory-*`, `public/*-logo.svg` 등 이미지는 실제 도면/로고가 아닌 범용 플레이스홀더입니다.
- `src/entities/**/model/*` 의 데이터는 데모용 목업이며 실제 운영 데이터가 아닙니다.
- `docs/` 에 시연 시나리오가 포함되어 있습니다.
