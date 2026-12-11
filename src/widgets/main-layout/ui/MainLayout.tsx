'use client';

import React, { Suspense, useState } from 'react';
import { Box, Toolbar } from '@mui/material';
import { ChevronRight } from '@mui/icons-material';
import { demoColors } from '@/shared/config/theme';
import { AppBarHeader } from './AppBarHeader';
import { Sidebar, DRAWER_WIDTH } from './Sidebar';

interface MainLayoutProps {
  children: React.ReactNode;
}

function SidebarFallback({ open }: { open: boolean }) {
  return (
    <Box
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        borderRight: '1px solid rgba(0, 0, 0, 0.08)',
        visibility: open ? 'visible' : 'hidden',
      }}
    />
  );
}

export function MainLayout({ children }: MainLayoutProps) {
  const [drawerOpen, setDrawerOpen] = useState(true);
  const toggle = () => setDrawerOpen((prev) => !prev);

  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      <AppBarHeader onToggleDrawer={toggle} />
      <Suspense fallback={<SidebarFallback open={drawerOpen} />}>
        <Sidebar open={drawerOpen} onToggleDrawer={toggle} />
      </Suspense>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: 0,
          overflow: 'hidden',
          backgroundColor: demoColors.white,
          marginLeft: drawerOpen ? 0 : `-${DRAWER_WIDTH}px`,
          transition: (theme) =>
            theme.transitions.create('margin', {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.leavingScreen,
            }),
        }}
      >
        <Toolbar />
        {children}
      </Box>

      {/* 사이드바가 닫혔을 때 좌측 엣지 열기 탭 */}
      {!drawerOpen && (
        <Box
          component="button"
          onClick={toggle}
          aria-label="사이드바 열기"
          sx={{
            position: 'fixed',
            left: 0,
            top: '10%',
            transform: 'translateY(-50%)',
            zIndex: (theme) => theme.zIndex.drawer,
            width: 20,
            height: 52,
            backgroundColor: 'rgba(255, 255, 255, 0.3)',
            border: '1px solid rgba(255,255,255,0.18)',
            borderLeft: 'none',
            borderRadius: '0 6px 6px 0',
            color: '#fff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            p: 0,
            '&:hover': { backgroundColor: '#003d7a' },
          }}
        >
          <ChevronRight fontSize="small" />
        </Box>
      )}
    </Box>
  );
}
