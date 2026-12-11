'use client';

import React from 'react';
import { Box } from '@mui/material';
import NextLink from 'next/link';
import type { MenuItem } from '@/shared/config/menu';

interface WorkplacePageLayoutProps {
  breadcrumbPath: MenuItem[];
  children: React.ReactNode;
}

export function WorkplacePageLayout({ breadcrumbPath, children }: WorkplacePageLayoutProps) {
  const path = breadcrumbPath.length > 0 ? breadcrumbPath : [];
  const rootItem = path[0];
  const childItems = path.slice(1);

  return (
    <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'hidden' }}>

      {/* 컴팩트 브레드크럼 바 */}
      <Box
        sx={{
          flexShrink: 0,
          px: 2,
          py: 0,
          height: 36,
          display: 'flex',
          alignItems: 'center',
          gap: 0.5,
          backgroundColor: '#002c5f',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        {rootItem && (
          <NextLink
            href="/"
            style={{
              fontSize: 12,
              color: 'rgba(255,255,255,0.55)',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            {rootItem.label}
          </NextLink>
        )}

        {childItems.map((item, index) => {
          const isLast = index === childItems.length - 1;
          const href = item.href ?? (item.mapLocationId ? `/?location=${item.mapLocationId}` : undefined);

          return (
            <React.Fragment key={item.id}>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', userSelect: 'none' }}>
                /
              </span>
              {isLast ? (
                <span
                  style={{
                    fontSize: 12,
                    color: '#fff',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.label}
                </span>
              ) : href ? (
                <NextLink
                  href={href}
                  style={{
                    fontSize: 12,
                    color: 'rgba(255,255,255,0.55)',
                    textDecoration: 'none',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.label}
                </NextLink>
              ) : (
                <span
                  style={{
                    fontSize: 12,
                    color: 'rgba(255,255,255,0.55)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.label}
                </span>
              )}
            </React.Fragment>
          );
        })}
      </Box>

      {/* 콘텐츠 영역 */}
      <Box
        sx={{
          flex: 1,
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
          mx: 2,
          my: 2,
          overflow: 'hidden',
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
