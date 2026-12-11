'use client';

import React from 'react';
import type { Location } from '@/entities/location/model/types';
import { X } from 'lucide-react';

interface LocationDetailPanelProps {
  location: Location | null;
  onClose: () => void;
}

export function LocationDetailPanel({ location, onClose }: LocationDetailPanelProps) {
  if (!location) return null;

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '50%',
        height: '100%',
        backgroundColor: 'white',
        boxShadow: '-2px 0 8px rgba(0,0,0,0.1)',
        zIndex: 20,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          padding: '20px',
          borderBottom: '1px solid #e0e0e0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: '#002c5f',
          color: 'white',
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontSize: '24px', fontWeight: 'bold' }}>
            {location.nameKo || location.name}
          </h2>
          {location.nameKo && (
            <p style={{ margin: '4px 0 0 0', fontSize: '14px', opacity: 0.9 }}>{location.name}</p>
          )}
        </div>
        <button
          onClick={onClose}
          style={{
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '4px',
            transition: 'background-color 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          <X size={24} color="white" />
        </button>
      </div>

      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '20px',
        }}
      >
        {location.image && (
          <div
            style={{
              width: '100%',
              position: 'relative',
              marginBottom: '24px',
              borderRadius: '8px',
              overflow: 'hidden',
              backgroundColor: '#f5f5f5',
            }}
          >
            <img
              src={location.image}
              alt={location.nameKo || location.name}
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                objectFit: 'contain',
              }}
            />
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <h3
              style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#666', fontWeight: 'bold' }}
            >
              유형
            </h3>
            <p style={{ margin: 0, fontSize: '16px' }}>
              {location.type.replace('_', ' ').toUpperCase()}
            </p>
          </div>

          <div>
            <h3
              style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#666', fontWeight: 'bold' }}
            >
              위치
            </h3>
            <p style={{ margin: 0, fontSize: '16px' }}>
              {location.city}, {location.country}
            </p>
          </div>

          <div>
            <h3
              style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#666', fontWeight: 'bold' }}
            >
              주소
            </h3>
            <p style={{ margin: 0, fontSize: '16px' }}>{location.address}</p>
          </div>

          {location.contact?.phone && (
            <div>
              <h3
                style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#666', fontWeight: 'bold' }}
              >
                연락처
              </h3>
              <p style={{ margin: 0, fontSize: '16px' }}>{location.contact.phone}</p>
              {location.contact.fax && (
                <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#666' }}>
                  Fax: {location.contact.fax}
                </p>
              )}
            </div>
          )}

          {location.description && (
            <div>
              <h3
                style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#666', fontWeight: 'bold' }}
              >
                설명
              </h3>
              <p style={{ margin: 0, fontSize: '16px', lineHeight: '1.6' }}>
                {location.description}
              </p>
            </div>
          )}

          {location.capacity && (
            <div>
              <h3
                style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#666', fontWeight: 'bold' }}
              >
                생산 능력
              </h3>
              <p style={{ margin: 0, fontSize: '16px' }}>{location.capacity}</p>
            </div>
          )}

          {location.specialty && location.specialty.length > 0 && (
            <div>
              <h3
                style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#666', fontWeight: 'bold' }}
              >
                특화 분야
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {location.specialty.map((item, index) => (
                  <span
                    key={index}
                    style={{
                      fontSize: '14px',
                      padding: '6px 12px',
                      backgroundColor: '#f0f4f8',
                      borderRadius: '6px',
                      color: '#002c5f',
                      fontWeight: '500',
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
