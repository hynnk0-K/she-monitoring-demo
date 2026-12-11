'use client';

import React from 'react';
import { useMap } from '@vis.gl/react-google-maps';
import { koreaRegionPolygons } from '@/entities/region/model/koreaRegionPolygons';

interface KoreaRegionPolygonsProps {
  onRegionClick: (regionName: string) => void;
}

export function KoreaRegionPolygons({ onRegionClick }: KoreaRegionPolygonsProps) {
  const map = useMap();
  const [polygons, setPolygons] = React.useState<google.maps.Polygon[]>([]);

  React.useEffect(() => {
    if (!map) return;

    polygons.forEach((polygon) => polygon.setMap(null));

    const newPolygons = koreaRegionPolygons.map((regionData) => {
      const polygon = new google.maps.Polygon({
        paths: regionData.paths,
        strokeColor: '#FFFFFF',
        strokeOpacity: 0.8,
        strokeWeight: 2,
        fillColor: regionData.color,
        fillOpacity: 0.5,
        map: map,
        clickable: true,
      });

      polygon.addListener('click', () => {
        onRegionClick(regionData.name);
      });

      polygon.addListener('mouseover', () => {
        polygon.setOptions({
          fillOpacity: 0.7,
          strokeWeight: 3,
        });
      });

      polygon.addListener('mouseout', () => {
        polygon.setOptions({
          fillOpacity: 0.5,
          strokeWeight: 2,
        });
      });

      return polygon;
    });

    setPolygons(newPolygons);

    return () => {
      newPolygons.forEach((polygon) => polygon.setMap(null));
    };
  }, [map, onRegionClick]);

  return null;
}
