'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Location, SHEAlarm, SHEStats } from '@/entities/location/model/types';
import { koreaLocations, globalLocations } from '@/entities/location/model/locations';

const alarmCategories = ['safety', 'health', 'environment'] as const;
const alarmLevels = ['critical', 'warning', 'normal'] as const;

const safetyTitles = [
  '작업장 안전 경보',
  '화재 감지 알림',
  '긴급 대피 필요',
  '안전장비 점검 필요',
  '위험 구역 접근 감지',
];

const healthTitles = [
  '공기질 기준 초과',
  '소음 레벨 경고',
  '작업자 건강 이상',
  '환기 시스템 점검',
  '온도 관리 필요',
];

const environmentTitles = [
  '적산전력량 기준치 초과',
  '전력 사용량 급증 감지',
  '전력가동 이상 알림',
  '적산전력량 주의 수준 도달',
  '전력 부하율 경고',
];

const descriptions = {
  safety: [
    '구역 용접라인에서 안전 센서 이상 감지',
    '구역에서 화재 감지 시스템 작동',
    '비상 대피로 차단 감지',
    '안전장비 미착용 작업자 발견',
    '위험물 보관 구역 온도 상승',
  ],
  health: [
    '작업장 미세먼지 농도 기준치 초과',
    '작업장 소음 레벨 85dB 초과',
    '작업자 체온 이상 감지',
    '환기 시스템 필터 교체 필요',
    '작업장 온도 35도 이상 상승',
  ],
  environment: [
    '적산전력량 1,500kWh 임계치 초과 (LORA 대기방지_153)',
    '전력 부하율 90% 이상 - 즉시 점검 필요',
    '전력가동 비정상 패턴 감지 (51공장)',
    '적산전력량 기준선 대비 20% 초과',
    '전력 사용량 피크 구간 진입 (대기질 모니터링)',
  ],
};

const generateRandomAlarm = (factoryId: string, factoryName: string): SHEAlarm => {
  const category = alarmCategories[Math.floor(Math.random() * alarmCategories.length)];
  const level = Math.random() > 0.7 ? 'critical' : Math.random() > 0.4 ? 'warning' : 'normal';

  let titles: string[];
  if (category === 'safety') titles = safetyTitles;
  else if (category === 'health') titles = healthTitles;
  else titles = environmentTitles;

  const title = titles[Math.floor(Math.random() * titles.length)];
  const descList = descriptions[category];
  const description = `${Math.floor(Math.random() * 5) + 1}${descList[Math.floor(Math.random() * descList.length)]}`;

  return {
    id: `alarm-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    level,
    category,
    title,
    description,
    location: factoryName,
    timestamp: new Date(),
    resolved: false,
  };
};

const calculateStats = (alarms: SHEAlarm[]): SHEStats => {
  return {
    activeAlarms: alarms.length,
    criticalAlarms: alarms.filter((a) => a.level === 'critical').length,
    warningAlarms: alarms.filter((a) => a.level === 'warning').length,
    recentAlarms: alarms.slice(0, 10),
    lastUpdate: new Date(),
  };
};

interface AlarmContextValue {
  getLocationById: (id: string) => Location | undefined;
  getAllLocations: () => Location[];
  getAlarmById: (id: string) => SHEAlarm | undefined;
}

const AlarmContext = createContext<AlarmContextValue | undefined>(undefined);

export function AlarmProvider({ children }: { children: React.ReactNode }) {
  const [allLocations, setAllLocations] = useState<Location[]>([
    ...koreaLocations,
    ...globalLocations.flatMap((group) => group.locations),
  ]);

  const addRandomAlarm = useCallback(() => {
    setAllLocations((prevLocations) => {
      const newLocations = [...prevLocations];
      const factories = newLocations.filter((loc) => loc.type === 'factory');
      if (factories.length === 0) return prevLocations;

      const selectedFactory = factories[Math.floor(Math.random() * factories.length)];

      if (selectedFactory.subLocations && selectedFactory.subLocations.length > 0) {
        const subFactory =
          selectedFactory.subLocations[
            Math.floor(Math.random() * selectedFactory.subLocations.length)
          ];
        const newAlarm = generateRandomAlarm(subFactory.id, subFactory.nameKo || subFactory.name);

        const updatedSubLocations = selectedFactory.subLocations.map((sub) => {
          if (sub.id === subFactory.id) {
            const currentAlarms = sub.sheStats?.recentAlarms || [];
            const updatedAlarms = [newAlarm, ...currentAlarms];
            return {
              ...sub,
              sheStats: calculateStats(updatedAlarms),
            };
          }
          return sub;
        });

        const allSubAlarms = updatedSubLocations.flatMap((sub) => sub.sheStats?.recentAlarms || []);

        const factoryIndex = newLocations.findIndex((loc) => loc.id === selectedFactory.id);
        if (factoryIndex !== -1) {
          newLocations[factoryIndex] = {
            ...selectedFactory,
            subLocations: updatedSubLocations,
            sheStats: calculateStats(allSubAlarms),
          };
        }
      } else {
        const newAlarm = generateRandomAlarm(
          selectedFactory.id,
          selectedFactory.nameKo || selectedFactory.name
        );
        const currentAlarms = selectedFactory.sheStats?.recentAlarms || [];
        const updatedAlarms = [newAlarm, ...currentAlarms];

        const factoryIndex = newLocations.findIndex((loc) => loc.id === selectedFactory.id);
        if (factoryIndex !== -1) {
          newLocations[factoryIndex] = {
            ...selectedFactory,
            sheStats: calculateStats(updatedAlarms),
          };
        }
      }

      return newLocations;
    });
  }, []);

  const removeOldAlarms = useCallback(() => {
    setAllLocations((prevLocations) => {
      let hasChanges = false;
      const newLocations = prevLocations.map((location) => {
        if (location.type === 'factory') {
          if (location.subLocations) {
            const updatedSubLocations = location.subLocations.map((sub) => {
              if (sub.sheStats) {
                const now = new Date();
                const filteredAlarms = sub.sheStats.recentAlarms.filter((alarm) => {
                  const alarmTime = new Date(alarm.timestamp);
                  const diffMinutes = (now.getTime() - alarmTime.getTime()) / 1000 / 60;
                  return diffMinutes < 5;
                });

                if (filteredAlarms.length !== sub.sheStats.recentAlarms.length) {
                  hasChanges = true;
                  return {
                    ...sub,
                    sheStats: calculateStats(filteredAlarms),
                  };
                }
              }
              return sub;
            });

            const allSubAlarms = updatedSubLocations.flatMap(
              (sub) => sub.sheStats?.recentAlarms || []
            );

            if (hasChanges) {
              return {
                ...location,
                subLocations: updatedSubLocations,
                sheStats: calculateStats(allSubAlarms),
              };
            }
          } else if (location.sheStats) {
            const now = new Date();
            const filteredAlarms = location.sheStats.recentAlarms.filter((alarm) => {
              const alarmTime = new Date(alarm.timestamp);
              const diffMinutes = (now.getTime() - alarmTime.getTime()) / 1000 / 60;
              return diffMinutes < 5;
            });

            if (filteredAlarms.length !== location.sheStats.recentAlarms.length) {
              hasChanges = true;
              return {
                ...location,
                sheStats: calculateStats(filteredAlarms),
              };
            }
          }
        }
        return location;
      });

      return hasChanges ? newLocations : prevLocations;
    });
  }, []);

  useEffect(() => {
    // 알람 자동 생성 중단
  }, [addRandomAlarm]);

  useEffect(() => {
    // 오래된 알람 자동 제거 중단
  }, [removeOldAlarms]);

  const getLocationById = useCallback(
    (id: string): Location | undefined => {
      const topLevel = allLocations.find((loc) => loc.id === id);
      if (topLevel) return topLevel;

      for (const location of allLocations) {
        if (location.subLocations) {
          const subLocation = location.subLocations.find((sub) => sub.id === id);
          if (subLocation) return subLocation;
        }
      }

      return undefined;
    },
    [allLocations]
  );

  const getAllLocations = useCallback(() => allLocations, [allLocations]);

  const getAlarmById = useCallback(
    (id: string): SHEAlarm | undefined => {
      for (const location of allLocations) {
        const alarms = location.sheStats?.recentAlarms ?? [];
        const found = alarms.find((a) => a.id === id);
        if (found) return found;
        if (location.subLocations) {
          for (const sub of location.subLocations) {
            const subAlarms = sub.sheStats?.recentAlarms ?? [];
            const subFound = subAlarms.find((a) => a.id === id);
            if (subFound) return subFound;
          }
        }
      }
      return undefined;
    },
    [allLocations]
  );

  const value: AlarmContextValue = {
    getLocationById,
    getAllLocations,
    getAlarmById,
  };

  return <AlarmContext.Provider value={value}>{children}</AlarmContext.Provider>;
}

export function useAlarmContext() {
  const context = useContext(AlarmContext);
  if (!context) {
    throw new Error('useAlarmContext must be used within an AlarmProvider');
  }
  return context;
}
