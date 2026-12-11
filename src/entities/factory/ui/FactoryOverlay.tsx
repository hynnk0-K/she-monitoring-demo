'use client';

import React from 'react';
import { useMap } from '@vis.gl/react-google-maps';
import type { Location } from '@/entities/location/model/types';
import { factoryPolygons, factoryCenters } from '@/entities/factory/model/factoryPolygons';
import { useAlarmContext } from '@/features/alarm/model/AlarmContext';

interface FactoryOverlayProps {
  location: Location;
  onSubLocationClick: (subLocation: Location) => void;
}

export function FactoryOverlay({
  location: initialLocation,
  onSubLocationClick,
}: FactoryOverlayProps) {
  const { getLocationById } = useAlarmContext();
  const location = getLocationById(initialLocation.id) || initialLocation;
  const map = useMap();
  const [overlay, setOverlay] = React.useState<google.maps.GroundOverlay | null>(null);
  const [polygons, setPolygons] = React.useState<google.maps.Polygon[]>([]);
  const [labelOverlays, setLabelOverlays] = React.useState<any[]>([]);
  const [isBadgeVisible, setIsBadgeVisible] = React.useState(true);

  React.useEffect(() => {
    const hasAlarm = location.sheStats && location.sheStats.activeAlarms > 0;

    if (hasAlarm) {
      const interval = setInterval(() => {
        setIsBadgeVisible((prev) => !prev);
      }, 500);
      return () => clearInterval(interval);
    } else {
      setIsBadgeVisible(true);
    }
  }, [location.sheStats]);

  React.useEffect(() => {
    if (!map || !location.image || !location.subLocations) return;

    polygons.forEach((polygon) => {
      polygon.setMap(null);
    });

    const clickListener = map.addListener('click', (e: google.maps.MapMouseEvent) => {
      if (e.latLng) {
        const lat = e.latLng.lat();
        const lng = e.latLng.lng();
        console.log(`{ lat: ${lat.toFixed(6)}, lng: ${lng.toFixed(6)} },`);
      }
    });

    class RotatedOverlay extends google.maps.OverlayView {
      private bounds: google.maps.LatLngBounds;
      private image: string;
      private div?: HTMLDivElement;
      private rotation: number;

      constructor(bounds: google.maps.LatLngBounds, image: string, rotation: number) {
        super();
        this.bounds = bounds;
        this.image = image;
        this.rotation = rotation;
      }

      onAdd() {
        const div = document.createElement('div');
        div.style.position = 'absolute';
        div.style.transformOrigin = 'center center';
        div.style.transform = `rotate(${this.rotation}deg)`;

        const img = document.createElement('img');
        img.src = this.image;
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.opacity = '0.5';
        img.style.pointerEvents = 'none';

        div.appendChild(img);
        this.div = div;

        const panes = this.getPanes();
        panes?.overlayLayer.appendChild(div);
      }

      draw() {
        const overlayProjection = this.getProjection();
        const sw = overlayProjection.fromLatLngToDivPixel(this.bounds.getSouthWest());
        const ne = overlayProjection.fromLatLngToDivPixel(this.bounds.getNorthEast());

        if (this.div && sw && ne) {
          this.div.style.left = sw.x + 'px';
          this.div.style.top = ne.y + 'px';
          this.div.style.width = ne.x - sw.x + 'px';
          this.div.style.height = sw.y - ne.y + 'px';
        }
      }

      onRemove() {
        if (this.div) {
          this.div.parentNode?.removeChild(this.div);
          this.div = undefined;
        }
      }
    }

    const bounds = new google.maps.LatLngBounds(
      new google.maps.LatLng(35.516, 129.352),
      new google.maps.LatLng(35.566, 129.412)
    );

    const rotatedOverlay = new RotatedOverlay(bounds, location.image, 45);
    rotatedOverlay.setMap(map);
    setOverlay(rotatedOverlay as any);

    const newPolygons = location.subLocations
      .map((subLocation) => {
        const paths = factoryPolygons[subLocation.id];
        if (!paths || paths.length === 0) return null;

        const polygon = new google.maps.Polygon({
          paths,
          strokeColor: '#002c5f',
          strokeOpacity: 0,
          strokeWeight: 2,
          fillColor: '#002c5f',
          fillOpacity: 0.5,
          clickable: true,
          map,
        });

        polygon.addListener('mouseover', () => {
          polygon.setOptions({
            fillOpacity: 0.8,
            strokeWeight: 3,
          });
        });

        polygon.addListener('mouseout', () => {
          polygon.setOptions({
            fillOpacity: 0.5,
            strokeWeight: 2,
          });
        });

        polygon.addListener('click', () => {
          onSubLocationClick(subLocation);
        });

        return polygon;
      })
      .filter(Boolean) as google.maps.Polygon[];

    setPolygons(newPolygons);

    class LabelOverlay extends google.maps.OverlayView {
      private position: google.maps.LatLng;
      private text: string;
      private div?: HTMLDivElement;
      private badge?: HTMLDivElement;
      private activeAlarms?: number;
      private criticalAlarms?: number;
      private onClick: () => void;

      constructor(
        position: google.maps.LatLng,
        text: string,
        onClick: () => void,
        activeAlarms?: number,
        criticalAlarms?: number
      ) {
        super();
        this.position = position;
        this.text = text;
        this.onClick = onClick;
        this.activeAlarms = activeAlarms;
        this.criticalAlarms = criticalAlarms;
      }

      updateBadgeVisibility(visible: boolean) {
        if (this.badge) {
          this.badge.style.opacity = visible ? '1' : '0.2';
        }
      }

      onAdd() {
        const container = document.createElement('div');
        container.style.position = 'absolute';
        container.style.cursor = 'pointer';
        container.style.pointerEvents = 'auto';
        container.addEventListener('click', (e) => {
          e.stopPropagation();
          this.onClick();
        });
        container.style.width = '32px';
        container.style.height = '32px';

        const pinContainer = document.createElement('div');
        pinContainer.style.position = 'relative';
        pinContainer.style.width = '32px';
        pinContainer.style.height = '32px';

        const pin = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        pin.setAttribute('width', '32');
        pin.setAttribute('height', '32');
        pin.setAttribute('viewBox', '0 0 24 24');
        pin.setAttribute('fill', '#002c5f');
        pin.setAttribute('stroke', 'white');
        pin.setAttribute('stroke-width', '1');
        pin.style.filter = 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))';
        pin.style.display = 'block';
        pin.innerHTML =
          '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle>';

        if (this.activeAlarms && this.activeAlarms > 0) {
          this.badge = document.createElement('div');
          this.badge.style.position = 'absolute';
          this.badge.style.top = '-12px';
          this.badge.style.right = '-10px';
          this.badge.style.backgroundColor =
            this.criticalAlarms && this.criticalAlarms > 0 ? '#dc2626' : '#f59e0b';
          this.badge.style.color = 'white';
          this.badge.style.borderRadius = '50%';
          this.badge.style.width = '24px';
          this.badge.style.height = '24px';
          this.badge.style.display = 'flex';
          this.badge.style.alignItems = 'center';
          this.badge.style.justifyContent = 'center';
          this.badge.style.fontSize = '12px';
          this.badge.style.fontWeight = 'bold';
          this.badge.style.boxShadow = '0 2px 4px rgba(0,0,0,0.3)';
          this.badge.style.border = '2px solid white';
          this.badge.style.transition = 'opacity 0.3s ease';
          this.badge.style.zIndex = '10';
          this.badge.textContent = String(this.activeAlarms);
          pinContainer.appendChild(this.badge);
        }

        pinContainer.appendChild(pin);

        const label = document.createElement('div');
        label.style.position = 'absolute';
        label.style.top = '24px';
        label.style.left = '50%';
        label.style.transform = 'translateX(-50%)';
        label.style.backgroundColor = 'transparent';
        label.style.color = 'white';
        label.style.padding = '4px 10px';
        label.style.borderRadius = '4px';
        label.style.fontSize = '12px';
        label.style.fontWeight = '600';
        label.style.whiteSpace = 'nowrap';
        label.style.boxShadow = '0 2px 6px rgba(0,0,0,0.3)';
        label.textContent = this.text;

        container.appendChild(pinContainer);
        container.appendChild(label);

        this.div = container;
        const panes = this.getPanes();
        panes?.overlayMouseTarget.appendChild(container);
      }

      draw() {
        const overlayProjection = this.getProjection();
        const pos = overlayProjection.fromLatLngToDivPixel(this.position);

        if (this.div && pos) {
          this.div.style.left = pos.x - this.div.offsetWidth / 2 + 'px';
          this.div.style.top = pos.y - this.div.offsetHeight + 'px';
        }
      }

      onRemove() {
        if (this.div) {
          this.div.parentNode?.removeChild(this.div);
          this.div = undefined;
        }
      }
    }

    const newLabels = location.subLocations
      .map((subLocation) => {
        const center = factoryCenters[subLocation.id];
        if (!center) return null;

        const plantNumber = subLocation.name.match(/\d+/)?.[0] || '';
        const labelText = `제조${plantNumber}공장`;

        const activeAlarms = subLocation.sheStats?.activeAlarms || 0;
        const criticalAlarms = subLocation.sheStats?.criticalAlarms || 0;

        const labelOverlay = new LabelOverlay(
          new google.maps.LatLng(center.lat, center.lng),
          labelText,
          () => onSubLocationClick(subLocation),
          activeAlarms,
          criticalAlarms
        );
        labelOverlay.setMap(map);
        return labelOverlay;
      })
      .filter(Boolean);

    setLabelOverlays(newLabels);

    return () => {
      google.maps.event.removeListener(clickListener);
      if (rotatedOverlay) {
        rotatedOverlay.setMap(null);
      }
      newPolygons.forEach((polygon) => {
        polygon.setMap(null);
      });
      newLabels.forEach((label) => {
        if (label) label.setMap(null);
      });
    };
  }, [map, location, onSubLocationClick]);

  React.useEffect(() => {
    labelOverlays.forEach((overlay) => {
      if (overlay?.updateBadgeVisibility) {
        overlay.updateBadgeVisibility(isBadgeVisible);
      }
    });
  }, [isBadgeVisible, labelOverlays]);

  return null;
}
