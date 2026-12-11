'use client';

import React from 'react';
import { AppBar, Toolbar, Box, IconButton, Typography, Button } from '@mui/material';
import {
  AccountCircle as AccountCircleIcon,
  ExitToApp as ExitToAppIcon,
} from '@mui/icons-material';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { demoColors } from '@/shared/config/theme';
import { useMapReset } from '@/shared/context/MapResetContext';

interface AppBarHeaderProps {
  onToggleDrawer: () => void;
}

export function AppBarHeader({ onToggleDrawer }: AppBarHeaderProps) {
  const router = useRouter();
  const { resetMap } = useMapReset() ?? {};
  const accountName = '';

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    resetMap?.();
    router.push('/');
    router.refresh();
  };

  const handleAccountClick = () => {
    router.push('/account');
  };

  const handleLogoutClick = () => {
    router.push('/logout');
  };

  return (
    <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Link
            href="/"
            onClick={handleLogoClick}
            style={{
              display: 'flex',
              alignItems: 'center',
              textDecoration: 'none',
              color: 'inherit',
            }}
          >
            <Image
              src="/demo-logo.svg"
              alt="DEMO"
              width={140}
              height={28}
              style={{ color: demoColors.white, cursor: 'pointer' }}
            />
          </Link>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          {/* <IconButton color="inherit" aria-label="search">
            <SearchIcon />
          </IconButton> */}
          <Button
            color="inherit"
            startIcon={<AccountCircleIcon />}
            onClick={handleAccountClick}
            sx={{ textTransform: 'none', minWidth: 0 }}
          >
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {accountName}
            </Typography>
          </Button>
          <Button
            color="inherit"
            startIcon={<ExitToAppIcon />}
            onClick={handleLogoutClick}
            sx={{ textTransform: 'none', minWidth: 0 }}
          ></Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
