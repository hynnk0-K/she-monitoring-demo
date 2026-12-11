'use client';

import React from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useMapReset } from '@/shared/context/MapResetContext';
import { useMapNavigation } from '@/shared/context/MapNavigationContext';
import { APIProvider, Map, useMap, AdvancedMarker } from '@vis.gl/react-google-maps';
import {
  getCountriesByRegionWithData,
  regions,
  countryToRegionMap,
  type CountryGroup,
} from '@/entities/location/model/locations';
import type { Location } from '@/entities/location/model/types';
import { CustomMarker } from '@/shared/ui/CustomMarker';
import { FactoryOverlay } from '@/entities/factory/ui/FactoryOverlay';
// import SHEInfoPanel from '@/features/she-info/ui/SHEInfoPanel';
import { Plant5EnvironmentMarkers } from '@/features/factory-environment-overview/ui/Plant5EnvironmentMarkers';
import { Plant5SensorPanel } from '@/features/factory-environment-overview/ui/Plant5SensorPanel';
import { Site5EnvironmentCategoryOverlay } from '@/features/factory-environment-overview/ui/Site5EnvironmentCategoryOverlay';
import { ChevronLeft, MapPin } from 'lucide-react';
import { useAlarmContext } from '@/features/alarm/model/AlarmContext';
import { demoColors } from '@/shared/config/theme';
import { SitePlantSummaryMarkers } from './SitePlantSummaryMarkers';
import { SiteMonitoringPanel } from './SiteMonitoringPanel';

interface GoogleMapComponentProps {
  apiKey: string;
}

const countryNameKo: Record<string, string> = {
  'South Korea': '대한민국',
  'United States': '미국',
  Mexico: '멕시코',
  Canada: '캐나다',
  Germany: '독일',
  'Czech Republic': '체코',
  'United Kingdom': '영국',
  China: '중국',
  India: '인도',
  Indonesia: '인도네시아',
  Japan: '일본',
  Australia: '호주',
  'United Arab Emirates': '아랍에미리트',
  'South Africa': '남아프리카공화국',
  Brazil: '브라질',
  Argentina: '아르헨티나',
};

const COUNTRY_ZOOM_LEVELS: Record<string, number> = {
  'South Korea': 7,
  'United States': 4,
  China: 5,
  Australia: 4,
  Brazil: 5,
  India: 5,
  Japan: 5,
};

const SITE_BOUNDS = {
  latMin: 35.51,
  latMax: 35.57,
  lngMin: 129.35,
  lngMax: 129.42,
};

const SITE_FACTORY_ID = 'kr-factory-site';

interface MapContentProps {
  selectedRegion: string;
  selectedCountry: string | null;
  selectedLocation: Location | null;
  onLocationSelect: (location: Location) => void;
  onCountrySelect: (country: string) => void;
  onRegionChange: (regionId: string) => void;
  onZoomOut: () => void;
  onResetToAll: () => void;
  locationIdToZoom?: string | null;
  onZoomComplete?: () => void;
  detailLocationId?: string | null;
  plant5SensorMode: boolean;
  sensorFocusCoords?: { lat: number; lng: number } | null;
  onSensorFocusComplete?: () => void;
  regionFocusKey?: number;
}

const ZOOM_REQUEST_DELIMITER = '__zoom__';

const RegionMarker = React.memo(
  ({
    region,
    onClick,
    alarmCount,
    hasCritical,
  }: {
    region: (typeof regions)[0];
    onClick: (id: string) => void;
    alarmCount?: number;
    hasCritical?: boolean;
  }) => {
    const [isBadgeVisible, setIsBadgeVisible] = React.useState(true);
    const hasAlarm = alarmCount !== undefined && alarmCount > 0;

    React.useEffect(() => {
      if (hasAlarm) {
        const interval = setInterval(() => {
          setIsBadgeVisible((prev) => !prev);
        }, 500);
        return () => clearInterval(interval);
      } else {
        setIsBadgeVisible(true);
      }
    }, [hasAlarm]);

    return (
      <AdvancedMarker
        key={region.id}
        position={region.center}
        onClick={(e) => {
          e.stop();
          onClick(region.id);
        }}
      >
        <div
          onClick={(e) => {
            e.stopPropagation();
            onClick(region.id);
          }}
          style={{
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            position: 'relative',
            padding: '8px',
            margin: '-8px',
          }}
        >
          <div style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}>
            <MapPin fill="#002c5f" stroke="white" strokeWidth={1} size={36} />
          </div>
          {hasAlarm && (
            <div
              style={{
                position: 'absolute',
                top: '-2px',
                right: '16px',
                backgroundColor: hasCritical ? demoColors.error : demoColors.warning,
                color: 'white',
                borderRadius: '50%',
                width: '22px',
                height: '22px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '11px',
                fontWeight: 'bold',
                boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                border: '2px solid white',
                opacity: isBadgeVisible ? 1 : 0.2,
                transition: 'opacity 0.3s ease',
              }}
            >
              {alarmCount}
            </div>
          )}
          <div
            style={{
              backgroundColor: demoColors.demoNavy,
              color: 'white',
              padding: '4px 12px',
              borderRadius: '12px',
              fontSize: '13px',
              fontWeight: '600',
              whiteSpace: 'nowrap',
              boxShadow: '0 2px 6px rgba(0,0,0,0.25)',
            }}
          >
            {region.name}
          </div>
        </div>
      </AdvancedMarker>
    );
  }
);
RegionMarker.displayName = 'RegionMarker';

const CountryMarker = React.memo(
  ({
    countryGroup,
    onClick,
  }: {
    countryGroup: CountryGroup;
    onClick: (group: CountryGroup) => void;
  }) => {
    return (
      <AdvancedMarker
        key={countryGroup.country}
        position={countryGroup.center}
        onClick={() => onClick(countryGroup)}
      >
        <div
          style={{
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
          }}
        >
          <div style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}>
            <MapPin fill="#002c5f" stroke="white" strokeWidth={1} size={36} />
          </div>
          <div
            style={{
              backgroundColor: demoColors.demoNavy,
              color: 'white',
              padding: '4px 12px',
              borderRadius: '12px',
              fontSize: '13px',
              fontWeight: '600',
              whiteSpace: 'nowrap',
              boxShadow: '0 2px 6px rgba(0,0,0,0.25)',
            }}
          >
            {countryNameKo[countryGroup.country] || countryGroup.country}
          </div>
        </div>
      </AdvancedMarker>
    );
  }
);
CountryMarker.displayName = 'CountryMarker';

function MapContent({
  selectedRegion,
  selectedCountry,
  selectedLocation,
  onLocationSelect,
  onCountrySelect,
  onRegionChange,
  onZoomOut,
  onResetToAll,
  locationIdToZoom,
  onZoomComplete,
  detailLocationId,
  plant5SensorMode,
  sensorFocusCoords,
  onSensorFocusComplete,
  regionFocusKey,
}: MapContentProps) {
  const map = useMap();
  const { getAllLocations, getLocationById } = useAlarmContext();
  const allLocs = getAllLocations();

  const countries = React.useMemo(
    () => getCountriesByRegionWithData(selectedRegion, allLocs),
    [selectedRegion, allLocs]
  );

  const prevZoomRef = React.useRef<number | undefined>(undefined);
  const animationRef = React.useRef<number | null>(null);

  const smoothTransition = React.useCallback(
    (targetCenter: google.maps.LatLngLiteral, targetZoom: number) => {
      if (!map) return;

      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }

      const startZoom = map.getZoom() || 0;
      const startCenter = map.getCenter();
      if (!startCenter) {
        map.moveCamera({ center: targetCenter, zoom: targetZoom });
        return;
      }

      const startLat = startCenter.lat();
      const startLng = startCenter.lng();

      if (
        Math.abs(startZoom - targetZoom) < 0.05 &&
        Math.abs(startLat - targetCenter.lat) < 0.001 &&
        Math.abs(startLng - targetCenter.lng) < 0.001
      ) {
        map.moveCamera({ center: targetCenter, zoom: targetZoom });
        return;
      }

      const isZoomOut = targetZoom < startZoom;
      const duration = isZoomOut ? 1000 : 1500;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease =
          progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        const currentZoom = startZoom + (targetZoom - startZoom) * ease;
        const currentLat = startLat + (targetCenter.lat - startLat) * ease;
        const currentLng = startLng + (targetCenter.lng - startLng) * ease;

        map.moveCamera({
          center: { lat: currentLat, lng: currentLng },
          zoom: currentZoom,
        });

        if (progress < 1) {
          animationRef.current = requestAnimationFrame(animate);
        } else {
          animationRef.current = null;
        }
      };

      animationRef.current = requestAnimationFrame(animate);
    },
    [map]
  );

  React.useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  React.useEffect(() => {
    if (!map) return;

    const clickListener = map.addListener('click', (e: google.maps.MapMouseEvent) => {
      if (e.latLng) {
        const lat = e.latLng.lat();
        const lng = e.latLng.lng();
        console.log(`클릭한 위치: { lat: ${lat.toFixed(6)}, lng: ${lng.toFixed(6)} }`);
      }
    });

    return () => {
      google.maps.event.removeListener(clickListener);
    };
  }, [map]);

  React.useEffect(() => {
    if (!map) return;

    const handleZoomChanged = () => {
      const currentZoom = map.getZoom();
      const center = map.getCenter();

      const prevZoom = prevZoomRef.current;
      prevZoomRef.current = currentZoom ?? prevZoomRef.current;

      const isZoomingOut =
        prevZoom !== undefined && currentZoom !== undefined && currentZoom < prevZoom;

      if (currentZoom !== undefined && currentZoom < 12 && selectedLocation && isZoomingOut) {
        onZoomOut();
      }

      if (currentZoom !== undefined && currentZoom < 3 && selectedCountry && isZoomingOut) {
        onResetToAll();
      }

      if (
        currentZoom !== undefined &&
        currentZoom >= 14 &&
        selectedCountry === 'South Korea' &&
        !selectedLocation &&
        center
      ) {
        const lat = center.lat();
        const lng = center.lng();

        if (
          lat >= SITE_BOUNDS.latMin &&
          lat <= SITE_BOUNDS.latMax &&
          lng >= SITE_BOUNDS.lngMin &&
          lng <= SITE_BOUNDS.lngMax
        ) {
          const siteFactory = countries
            .find((c) => c.country === 'South Korea')
            ?.locations.find((loc) => loc.id === 'kr-factory-site');

          if (siteFactory) {
            onLocationSelect(siteFactory);
          }
        }
      }
    };

    const listener = map.addListener('zoom_changed', handleZoomChanged);

    return () => {
      google.maps.event.removeListener(listener);
    };
  }, [
    map,
    selectedLocation,
    selectedCountry,
    onZoomOut,
    onLocationSelect,
    onResetToAll,
    countries,
  ]);

  React.useEffect(() => {
    if (!map) return;

    if (selectedLocation) return;

    // 대한민국 선택 시에는 국가 대표점(서울) 대신 한국 권역 중심으로 항상 포커스
    if (selectedRegion === 'korea') {
      const koreaRegion = regions.find((r) => r.id === 'korea');
      if (koreaRegion) {
        smoothTransition(koreaRegion.center, koreaRegion.zoom);
        return;
      }
    }

    if (selectedCountry) {
      const currentCountries = getCountriesByRegionWithData(selectedRegion, allLocs);
      const countryGroup = currentCountries.find((c) => c.country === selectedCountry);
      if (countryGroup) {
        const zoomLevel = COUNTRY_ZOOM_LEVELS[countryGroup.country] || 6;
        smoothTransition(countryGroup.center, zoomLevel);
      } else {
        const region = regions.find((r) => r.id === selectedRegion);
        if (region) {
          smoothTransition(region.center, region.zoom);
        }
      }
    } else if (selectedRegion !== 'all') {
      const region = regions.find((r) => r.id === selectedRegion);
      if (region) {
        smoothTransition(region.center, region.zoom);
      }
    } else {
      smoothTransition({ lat: 21.915078, lng: -11.984534 }, 2.6);
    }
  }, [
    map,
    selectedRegion,
    selectedCountry,
    selectedLocation,
    allLocs,
    smoothTransition,
    regionFocusKey,
  ]);

  const getZoomLevel = (location: Location): number => {
    if (location.id === 'kr-factory-site-plant5') return 17.2;
    if (location.zoomLevel) return location.zoomLevel;

    switch (location.type) {
      case 'headquarters':
        return 16;
      case 'factory':
        return 15;
      case 'research':
        return 15;
      case 'regional_office':
        return 13;
      case 'sales_office':
        return 14;
      default:
        return 12;
    }
  };

  React.useEffect(() => {
    if (!map || !locationIdToZoom || !onZoomComplete) return;
    const [targetLocationId] = locationIdToZoom.split(ZOOM_REQUEST_DELIMITER);
    const location = getLocationById(targetLocationId);
    if (location) {
      smoothTransition(location.coordinates, getZoomLevel(location));
      onZoomComplete();
    }
  }, [map, locationIdToZoom, getLocationById, onZoomComplete, smoothTransition]);

  React.useEffect(() => {
    if (!map || !sensorFocusCoords) return;
    smoothTransition(sensorFocusCoords, 17);
    onSensorFocusComplete?.();
  }, [map, sensorFocusCoords]);

  const handleMarkerClick = (location: Location) => {
    const isSecondClickOnPlant5 =
      location.id === 'kr-factory-site-plant5' &&
      detailLocationId === 'kr-factory-site-plant5' &&
      !plant5SensorMode;

    onLocationSelect(location);
    if (map) {
      const latestLocation = allLocs.find((loc) => loc.id === location.id) || location;
      const zoom = isSecondClickOnPlant5 ? 17 : getZoomLevel(latestLocation);
      smoothTransition(latestLocation.coordinates, zoom);
    }
  };

  const handleCountryMarkerClick = (countryGroup: CountryGroup) => {
    onCountrySelect(countryGroup.country);
  };

  const handleRegionMarkerClick = (regionId: string) => {
    onRegionChange(regionId);
  };

  if (!map) return null;

  if (selectedRegion === 'all') {
    return (
      <>
        {regions.map((region) => {
          let alarmCount = 0;
          let hasCritical = false;

          const regionCountries = getCountriesByRegionWithData(region.id, allLocs);
          regionCountries.forEach((countryGroup) => {
            countryGroup.locations.forEach((loc) => {
              if (loc.sheStats) {
                alarmCount += loc.sheStats.activeAlarms;
                if (loc.sheStats.criticalAlarms > 0) {
                  hasCritical = true;
                }
              }
            });
          });

          return (
            <RegionMarker
              key={region.id}
              region={region}
              onClick={handleRegionMarkerClick}
              alarmCount={alarmCount > 0 ? alarmCount : undefined}
              hasCritical={hasCritical}
            />
          );
        })}
      </>
    );
  }

  if (!selectedCountry) {
    return (
      <>
        {countries.map((countryGroup) => (
          <CountryMarker
            key={countryGroup.country}
            countryGroup={countryGroup}
            onClick={handleCountryMarkerClick}
          />
        ))}
      </>
    );
  }

  if (
    selectedLocation &&
    selectedLocation.subLocations &&
    selectedLocation.subLocations.length > 0
  ) {
    if (plant5SensorMode) return null;

    return (
      <>
        {selectedLocation.id === 'kr-factory-site' && selectedLocation.image ? (
          <FactoryOverlay location={selectedLocation} onSubLocationClick={handleMarkerClick} />
        ) : (
          selectedLocation.subLocations.map((subLocation) => (
            <CustomMarker
              key={subLocation.id}
              location={subLocation}
              onClick={() => handleMarkerClick(subLocation)}
            />
          ))
        )}
      </>
    );
  }

  const selectedCountryGroup = countries.find((c) => c.country === selectedCountry);
  if (!selectedCountryGroup) return null;

  return (
    <>
      {selectedCountryGroup.locations.map((location) => (
        <CustomMarker
          key={location.id}
          location={location}
          onClick={() => handleMarkerClick(location)}
        />
      ))}
    </>
  );
}

export function GoogleMapComponent({ apiKey }: GoogleMapComponentProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedRegion, setSelectedRegion] = React.useState<string>('all');
  const [selectedCountry, setSelectedCountry] = React.useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = React.useState<Location | null>(null);
  const [detailLocation, setDetailLocation] = React.useState<Location | null>(null);
  const [locationIdToZoom, setLocationIdToZoom] = React.useState<string | null>(null);
  const [plant5SensorMode, setPlant5SensorMode] = React.useState(false);
  const [plant5SelectedSensorId, setPlant5SelectedSensorId] = React.useState<string | null>(null);
  const [plant5PanelCollapsed, setPlant5PanelCollapsed] = React.useState(false);
  const [sensorFocusCoords, setSensorFocusCoords] = React.useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [isRightDetailPanelCollapsed, setIsRightDetailPanelCollapsed] = React.useState(true);
  const [panelWidth, setPanelWidth] = React.useState(380);
  const [regionFocusKey, setRegionFocusKey] = React.useState(0);
  const isResizingRef = React.useRef(false);

  const { getLocationById } = useAlarmContext();
  const navCtx = useMapNavigation();
  const isSiteFactoryView =
    selectedLocation?.id === SITE_FACTORY_ID && detailLocation === null && !plant5SensorMode;
  const sitePlants = React.useMemo(
    () => (selectedLocation?.id === SITE_FACTORY_ID ? (selectedLocation.subLocations ?? []) : []),
    [selectedLocation]
  );

  // location 동기화는 MapContent 카메라 effect보다 먼저 실행되어야 함(그렇지 않으면 한국 뷰로 한 번 더 pan).
  React.useLayoutEffect(() => {
    const locationId = searchParams.get('location');
    if (!locationId) return;

    const location = getLocationById(locationId);
    if (!location) return;

    const triggerLocationZoom = () => {
      // 같은 location 재선택 시에도 카메라 이동이 항상 재실행되도록 요청 토큰을 부여
      setLocationIdToZoom(`${locationId}${ZOOM_REQUEST_DELIMITER}${Date.now()}`);
    };

    const isSubLocation =
      location.country === 'South Korea' && location.id.startsWith('kr-factory-site-plant');
    if (isSubLocation) {
      const parent = getLocationById('kr-factory-site');
      if (parent) {
        setSelectedRegion('korea');
        setSelectedCountry('South Korea');
        setSelectedLocation(parent);
        setDetailLocation(location);
        triggerLocationZoom();
        setPlant5SensorMode(false);
        setPlant5SelectedSensorId(null);
        setPlant5PanelCollapsed(false);
        setSensorFocusCoords(null);
        setIsRightDetailPanelCollapsed(false);
      }
    } else {
      setSelectedRegion(
        location.country === 'South Korea' ? 'korea' : countryToRegionMap[location.country] || 'all'
      );
      setSelectedCountry(location.country);
      setSelectedLocation(location.subLocations?.length ? location : null);
      setDetailLocation(location.subLocations?.length ? null : location);
      triggerLocationZoom();
      setPlant5SensorMode(false);
      setPlant5SelectedSensorId(null);
      setPlant5PanelCollapsed(false);
      setSensorFocusCoords(null);
      if (location.id === SITE_FACTORY_ID) {
        setIsRightDetailPanelCollapsed(false);
      }
    }
  }, [searchParams, getLocationById]);

  React.useLayoutEffect(() => {
    const locationId = searchParams.get('location');
    const regionId = searchParams.get('region');
    if (locationId || !regionId) return;

    setLocationIdToZoom(null);
    setDetailLocation(null);
    setSelectedLocation(null);
    setPlant5SensorMode(false);
    setPlant5SelectedSensorId(null);
    setPlant5PanelCollapsed(false);
    setSensorFocusCoords(null);
    setRegionFocusKey(Date.now());

    if (regionId === 'all') {
      setSelectedRegion('all');
      setSelectedCountry(null);
      return;
    }

    if (regionId === 'korea') {
      setSelectedRegion('korea');
      setSelectedCountry('South Korea');
      return;
    }

    setSelectedRegion(regionId);
    setSelectedCountry(null);
  }, [searchParams]);

  const handleZoomComplete = React.useCallback(() => {
    setLocationIdToZoom(null);
    // location 파라미터는 breadcrumb 표시를 위해 URL에 유지
  }, []);

  const handleLocationSelect = (location: Location) => {
    if (location.subLocations && location.subLocations.length > 0) {
      setSelectedLocation(location);
      setDetailLocation(null);
      setPlant5SensorMode(false);
      setIsRightDetailPanelCollapsed(false);
    } else {
      if (
        location.id === 'kr-factory-site-plant5' &&
        detailLocation?.id === 'kr-factory-site-plant5' &&
        !plant5SensorMode
      ) {
        setPlant5SensorMode(true);
      } else {
        setPlant5SensorMode(false);
      }
      setDetailLocation(location);
      setLocationIdToZoom(`${location.id}${ZOOM_REQUEST_DELIMITER}${Date.now()}`);
      setIsRightDetailPanelCollapsed(false);
      router.replace(`/?location=${location.id}`);
    }
  };

  const handleCountrySelect = (country: string) => {
    setSelectedCountry(country);
    const regionId = countryToRegionMap[country];
    if (regionId) {
      setSelectedRegion(regionId);
    }
  };

  const handleSensorSelect = React.useCallback(
    (sensor: { id: string; lat: number; lng: number }) => {
      setPlant5SelectedSensorId(sensor.id);
      setSensorFocusCoords({ lat: sensor.lat, lng: sensor.lng });
    },
    []
  );

  const handleSensorFocusComplete = React.useCallback(() => {
    setSensorFocusCoords(null);
  }, []);

  const resetPlant5State = React.useCallback(() => {
    setPlant5SensorMode(false);
    setPlant5SelectedSensorId(null);
    setPlant5PanelCollapsed(false);
    setSensorFocusCoords(null);
  }, []);

  const handleCloseDetail = () => {
    setDetailLocation(null);
    resetPlant5State();
  };

  const handleRegionChange = React.useCallback(
    (regionId: string) => {
      setLocationIdToZoom(null);
      setDetailLocation(null);
      setSelectedLocation(null);
      resetPlant5State();
      navCtx?.sync(regionId);
      setRegionFocusKey(Date.now());
      if (regionId === 'korea') {
        setSelectedRegion('korea');
        setSelectedCountry('South Korea');
        return;
      }
      setSelectedRegion(regionId);
      setSelectedCountry(null);
    },
    [navCtx, resetPlant5State]
  );

  const handleZoomOut = () => {
    setSelectedLocation(null);
    setDetailLocation(null);
    resetPlant5State();
  };

  const handleResetToAll = React.useCallback(() => {
    setSelectedRegion('all');
    setSelectedCountry(null);
    setSelectedLocation(null);
    setDetailLocation(null);
    resetPlant5State();
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('location');
      window.history.replaceState({}, '', url.pathname + (url.search || ''));
    }
  }, []);

  const { registerReset } = useMapReset() ?? {};
  React.useEffect(() => {
    registerReset?.(handleResetToAll);
  }, [registerReset, handleResetToAll]);

  React.useEffect(() => {
    navCtx?.register(handleRegionChange);
  }, [navCtx, handleRegionChange]);

  const showRightPanel = !plant5SensorMode;
  const showPlant5CategoryOverlay =
    detailLocation?.id === 'kr-factory-site-plant5' && !plant5SensorMode;
  const PANEL_MIN_WIDTH = 320;
  const PANEL_MAX_WIDTH = 640;

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizingRef.current) return;
      const next = window.innerWidth - e.clientX;
      const clamped = Math.max(PANEL_MIN_WIDTH, Math.min(PANEL_MAX_WIDTH, next));
      setPanelWidth(clamped);
    };

    const handleMouseUp = () => {
      isResizingRef.current = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const handleResizeStart = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    isResizingRef.current = true;
  };

  return (
    <APIProvider apiKey={apiKey} libraries={['marker']}>
      <div style={{ display: 'flex', width: '100%', height: '100%' }}>
        {/* ── 지도 영역 ── */}
        <div style={{ flex: 1, position: 'relative', minWidth: 0, overflow: 'hidden' }}>
          <Map
            defaultCenter={{ lat: 36, lng: 7 }}
            defaultZoom={2.6}
            gestureHandling={'greedy'}
            disableDefaultUI={true}
            clickableIcons={false}
            style={{ width: '100%', height: '100%' }}
            mapTypeId={'hybrid'}
            mapId="964fc9ea74f44a638d458845"
          >
            <MapContent
              selectedRegion={selectedRegion}
              selectedCountry={selectedCountry}
              selectedLocation={selectedLocation}
              onLocationSelect={handleLocationSelect}
              onCountrySelect={handleCountrySelect}
              onRegionChange={handleRegionChange}
              onZoomOut={handleZoomOut}
              onResetToAll={handleResetToAll}
              locationIdToZoom={locationIdToZoom}
              onZoomComplete={handleZoomComplete}
              detailLocationId={detailLocation?.id}
              plant5SensorMode={plant5SensorMode}
              sensorFocusCoords={sensorFocusCoords}
              onSensorFocusComplete={handleSensorFocusComplete}
              regionFocusKey={regionFocusKey}
            />
            {isSiteFactoryView && (
              <SitePlantSummaryMarkers plants={sitePlants} onSelectPlant={handleLocationSelect} />
            )}
            {plant5SensorMode && (
              <Plant5EnvironmentMarkers
                selectedSensorId={plant5SelectedSensorId}
                onSensorSelect={handleSensorSelect}
              />
            )}
          </Map>
          {showPlant5CategoryOverlay && <Site5EnvironmentCategoryOverlay />}

          {/* Plant5 센서 패널 (지도 위 overlay 유지) */}
          {plant5SensorMode && (
            <Plant5SensorPanel
              isCollapsed={plant5PanelCollapsed}
              onToggleCollapsed={setPlant5PanelCollapsed}
              onClose={handleCloseDetail}
              selectedSensorId={plant5SelectedSensorId}
              onSensorSelect={handleSensorSelect}
            />
          )}

          {/* 우측 패널 접힘 핸들 */}
          {showRightPanel && isRightDetailPanelCollapsed && (
            <button
              type="button"
              onClick={() => setIsRightDetailPanelCollapsed(false)}
              style={{
                position: 'absolute',
                top: '50%',
                right: 0,
                transform: 'translateY(-50%)',
                width: 20,
                height: 56,
                backgroundColor: 'rgba(7, 20, 45, 0.92)',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRight: 'none',
                borderRadius: '6px 0 0 6px',
                color: '#94a3b8',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
              }}
              aria-label="패널 펼치기"
            >
              <ChevronLeft size={16} />
            </button>
          )}
        </div>

        {/* ── 우측 슬라이드 패널 ── */}
        {showRightPanel && (
          <div
            style={{
              width: isRightDetailPanelCollapsed ? 0 : panelWidth,
              flexShrink: 0,
              overflow: 'hidden',
              transition: 'width 0.25s ease',
              position: 'relative',
            }}
          >
            {!isRightDetailPanelCollapsed && (
              <div
                role="separator"
                aria-label="우측 패널 크기 조절"
                onMouseDown={handleResizeStart}
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  width: 8,
                  height: '100%',
                  transform: 'translateX(-50%)',
                  cursor: 'col-resize',
                  zIndex: 11,
                }}
              />
            )}
            {/* 내부는 항상 고정 너비 — transition 중 레이아웃 깨짐 방지 */}
            <div style={{ width: panelWidth, height: '100%' }}>
              <SiteMonitoringPanel
                detailLocation={detailLocation}
                isSiteFactoryView={isSiteFactoryView}
                sitePlants={sitePlants}
                defaultFactoryName={
                  selectedLocation?.nameKo || selectedLocation?.name || '제조공장'
                }
                onSelectPlant={handleLocationSelect}
                onCloseDetail={handleCloseDetail}
                onCollapse={() => setIsRightDetailPanelCollapsed(true)}
              />
            </div>
          </div>
        )}
      </div>
    </APIProvider>
  );
}
