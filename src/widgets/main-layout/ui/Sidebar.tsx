'use client';

import React, { useState, useEffect } from 'react';
import {
  Drawer,
  Toolbar,
  Box,
  List,
  IconButton,
  Tooltip,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Typography,
} from '@mui/material';
import { ChevronLeft } from '@mui/icons-material';
import { usePathname, useSearchParams, useRouter } from 'next/navigation';
import { regions } from '@/entities/location/model/locations';
import {
  sidebarMenuItems,
  findMenuItemPathByHref,
  getOpenMenuItemIdsForPathname,
  getOpenMenuItemIdsForMapLocationId,
  type MenuItem as MenuItemType,
} from '@/shared/config/menu';
import { useMapNavigation } from '@/shared/context/MapNavigationContext';
import { MenuItemButton } from './MenuItemButton';

export const DRAWER_WIDTH = 239;
const CATEGORY_L1_LABELS = ['안전', '보건', '환경'] as const;

function getDescendantIds(item: MenuItemType): string[] {
  const ids: string[] = [];
  if (item.children) {
    item.children.forEach((child) => {
      ids.push(child.id);
      ids.push(...getDescendantIds(child));
    });
  }
  return ids;
}

function findMenuItemById(items: MenuItemType[], targetId: string): MenuItemType | null {
  for (const item of items) {
    if (item.id === targetId) return item;
    if (item.children) {
      const found = findMenuItemById(item.children, targetId);
      if (found) return found;
    }
  }
  return null;
}

function getEnabledChildren(items: MenuItemType[] = []): MenuItemType[] {
  return items.filter((item) => !item.disabled);
}

interface SidebarProps {
  open: boolean;
  onToggleDrawer?: () => void;
}

export function Sidebar({ open, onToggleDrawer }: SidebarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const navCtx = useMapNavigation();

  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    'dashboard-workplace': true,
  });

  useEffect(() => {
    if (pathname === '/') {
      const locationId = searchParams.get('location');
      if (locationId) {
        if (locationId === 'kr-factory-site') {
          const siteGroup = findMenuItemById(sidebarMenuItems, 'dashboard-workplace-site-group');
          const descendantIds = siteGroup ? getDescendantIds(siteGroup) : [];
          setOpenItems((prev) => {
            const next: Record<string, boolean> = {
              ...prev,
              'dashboard-workplace': true,
              'dashboard-workplace-site-group': false,
            };
            descendantIds.forEach((id) => {
              next[id] = false;
            });
            return next;
          });
          return;
        }
        const idsToOpen = getOpenMenuItemIdsForMapLocationId(sidebarMenuItems, locationId);
        if (idsToOpen.length > 0) {
          setOpenItems((prev) => ({
            ...prev,
            ...Object.fromEntries(idsToOpen.map((id) => [id, true])),
          }));
        }
      }
    }
  }, [pathname, searchParams]);

  useEffect(() => {
    if (pathname.startsWith('/workplace/')) {
      const idsToOpen = getOpenMenuItemIdsForPathname(sidebarMenuItems, pathname);
      if (idsToOpen.length > 0) {
        setOpenItems((prev) => ({
          ...prev,
          ...Object.fromEntries(idsToOpen.map((id) => [id, true])),
        }));
      }
    }
  }, [pathname]);

  const handleMenuToggle = (id: string, item: MenuItemType) => {
    const isClosing = openItems[id] ?? false;
    setOpenItems((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (isClosing) {
        getDescendantIds(item).forEach((descId) => {
          next[descId] = false;
        });
      }
      return next;
    });
  };

  const selectedRegion = navCtx?.selectedRegion ?? 'all';

  const handleRegionChange = (regionId: string) => {
    const focus = Date.now();
    if (pathname === '/' && navCtx) {
      navCtx.onRegionChange(regionId);
      router.replace(`/?region=${regionId}&focus=${focus}`);
      return;
    }
    router.push(`/?region=${regionId}&focus=${focus}`);
  };

  // 사업장 select: 공장 그룹 레벨 (제조공장, 제2공장 등)
  const workplaceGroups: MenuItemType[] = (sidebarMenuItems[0]?.children ?? []).filter(
    (item) => !!item.mapLocationId
  );

  const handleWorkplaceSelect = (mapLocationId: string) => {
    const currentLocation = searchParams.get('location');
    const forceFocus = currentLocation === mapLocationId ? `&focus=${Date.now()}` : '';
    router.push(`/?location=${mapLocationId}${forceFocus}`);
  };

  const pathPlantToLocationId: Record<string, string> = {
    site: 'kr-factory-site',
    site1: 'kr-factory-site-plant1',
    site2: 'kr-factory-site-plant2',
    site3: 'kr-factory-site-plant3',
    site4: 'kr-factory-site-plant4',
    site5: 'kr-factory-site-plant5',
  };
  const pathnamePlantMatch = pathname.match(/^\/workplace\/(site(?:[1-5])?)(?:\/|$)/);
  const currentLocationId =
    pathname === '/'
      ? (searchParams.get('location') ?? '')
      : pathnamePlantMatch
        ? pathPlantToLocationId[pathnamePlantMatch[1]]
        : '';

  const isWorkplacePath = pathname.startsWith('/workplace/');
  const menuPathByHref = isWorkplacePath
    ? (findMenuItemPathByHref(sidebarMenuItems, pathname) ?? [])
    : [];
  const workplaceFromMenuPath = isWorkplacePath
    ? (menuPathByHref.find((item) => item.id === 'dashboard-workplace-site-group') ??
      menuPathByHref.find((item) => item.mapLocationId === 'kr-factory-site') ??
      null)
    : null;
  const plantFromMenuPath = isWorkplacePath
    ? pathname.startsWith('/workplace/site/')
      ? null
      : (menuPathByHref.find((item) => item.mapLocationId?.startsWith('kr-factory-site-plant')) ??
        null)
    : null;

  // 현재 선택된 사업장 그룹 (제조공장 등)
  const currentWorkplace =
    workplaceGroups.find(
      (g) =>
        g.mapLocationId === currentLocationId ||
        (g.children ?? []).some((child) => child.mapLocationId === currentLocationId)
    ) ??
    (workplaceFromMenuPath
      ? (workplaceGroups.find((g) => g.id === workplaceFromMenuPath.id) ?? null)
      : null);

  // 사업장 그룹 아래 개별 공장 목록 (제조1,2,3,4,5공장)
  const plantItems: MenuItemType[] = (currentWorkplace?.children ?? []).filter(
    (item) => !!item.mapLocationId
  );

  // 현재 선택된 개별 공장
  const currentPlant =
    plantItems.find((p) => p.mapLocationId === currentLocationId) ??
    (plantFromMenuPath ? (plantItems.find((p) => p.id === plantFromMenuPath.id) ?? null) : null);

  const handlePlantSelect = (mapLocationId: string) => {
    const currentLocation = searchParams.get('location');
    const forceFocus = currentLocation === mapLocationId ? `&focus=${Date.now()}` : '';
    router.push(`/?location=${mapLocationId}${forceFocus}`);
  };

  const isMapPage = pathname === '/';
  const isWorkplacePage = pathname.startsWith('/workplace/');

  // 안전/보건/환경 공통 템플릿: 제조 5공장의 children을 모든 공장에서 공유
  const site5Children =
    findMenuItemById(sidebarMenuItems, 'dashboard-workplace-site5')?.children ?? [];

  const categoryRootItems = getEnabledChildren(
    (currentPlant?.children?.length ? currentPlant.children : site5Children).filter((item) =>
      CATEGORY_L1_LABELS.includes(item.label as (typeof CATEGORY_L1_LABELS)[number])
    )
  );
  const isCategoryAvailable = !!currentWorkplace;
  const shouldShowCategorySection = isCategoryAvailable && !currentPlant;

  const currentCategoryPath =
    currentPlant && pathname.startsWith('/workplace/')
      ? (findMenuItemPathByHref(currentPlant.children ?? [], pathname) ?? [])
      : [];

  const [selectedCategory1, setSelectedCategory1] = useState('');
  const [selectedCategory2, setSelectedCategory2] = useState('');
  const [selectedCategory3, setSelectedCategory3] = useState('');

  useEffect(() => {
    setSelectedCategory1(currentCategoryPath[0]?.id ?? '');
    setSelectedCategory2(currentCategoryPath[1]?.id ?? '');
    setSelectedCategory3(currentCategoryPath[2]?.id ?? '');
  }, [pathname, currentPlant?.id]);

  const selectedLevel1Item = categoryRootItems.find((item) => item.id === selectedCategory1);
  const level2Items = getEnabledChildren(selectedLevel1Item?.children ?? []);

  const selectedLevel2Item = level2Items.find((item) => item.id === selectedCategory2);
  const level3Items = getEnabledChildren(selectedLevel2Item?.children ?? []);

  const routeIfLeaf = (item: MenuItemType | undefined) => {
    if (!item || item.disabled) return;
    if (!item.children?.length && item.href) {
      router.push(item.href);
    }
  };

  // 지도/사업장 페이지: 공장 선택 시 해당 children(없으면 제조5 템플릿), 미선택 시 빈 목록
  const menuItemsToShow: MenuItemType[] =
    isMapPage || isWorkplacePage
      ? currentPlant
        ? currentPlant.children?.length
          ? currentPlant.children
          : site5Children
        : []
      : sidebarMenuItems;

  return (
    <Drawer
      variant="persistent"
      open={open}
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
          borderRight: '1px solid rgba(0, 0, 0, 0.08)',
        },
      }}
    >
      {/* AppBar 높이 spacer — 지도 페이지에서는 버튼 없이 순수 spacer로만 사용 */}
      <Toolbar sx={{ display: 'flex', justifyContent: 'flex-end', minHeight: 'inherit' }}>
        {!isMapPage && onToggleDrawer && (
          <Tooltip title="사이드바 접기">
            <IconButton size="small" onClick={onToggleDrawer} aria-label="collapse sidebar">
              <ChevronLeft fontSize="small" />
            </IconButton>
          </Tooltip>
        )}
      </Toolbar>

      {/* 지역 + 사업장 선택 (지도/사업장 페이지 공통) */}
      <Box
        sx={{
          borderBottom: '1px solid rgba(0,0,0,0.08)',
          px: 1.5,
          pt: 1.5,
          pb: 2,
          display: 'flex',
          flexDirection: 'column',
          gap: 1.5,
        }}
      >
        {/* 섹션 헤더: 타이틀 + 접기 chevron */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography sx={{ fontSize: 13, fontWeight: 600 }}>사용법인/대리점 선택</Typography>
          {onToggleDrawer && (
            <Tooltip title="사이드바 접기">
              <IconButton size="small" onClick={onToggleDrawer} aria-label="collapse sidebar">
                <ChevronLeft fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
        </Box>

        {/* 지역 (항상 노출) */}
        <FormControl size="small" fullWidth>
          <InputLabel sx={{ fontSize: 12 }}>지역</InputLabel>
          <Select
            value={selectedRegion}
            label="지역"
            onChange={(e) => handleRegionChange(e.target.value)}
            sx={{ fontSize: 13, backgroundColor: '#fff' }}
          >
            <MenuItem value="all" sx={{ fontSize: 13 }}>
              전체
            </MenuItem>
            {regions.map((r) => (
              <MenuItem key={r.id} value={r.id} sx={{ fontSize: 13 }}>
                {r.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* 사업장 — 제조1~5공장 개별 항목 */}
        <FormControl size="small" fullWidth>
          <InputLabel shrink sx={{ fontSize: 12 }}>
            사업장
          </InputLabel>
          <Select
            value={currentWorkplace?.mapLocationId ?? ''}
            label="사업장"
            displayEmpty
            onChange={(e) => {
              if (e.target.value) handleWorkplaceSelect(e.target.value as string);
            }}
            sx={{ fontSize: 13, backgroundColor: '#fff' }}
          >
            <MenuItem value="" sx={{ fontSize: 13, color: 'text.disabled' }}>
              선택
            </MenuItem>
            {workplaceGroups.map((item) => (
              <MenuItem key={item.id} value={item.mapLocationId ?? ''} sx={{ fontSize: 13 }}>
                {item.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* 공장 — 사업장 선택 시에만 표시 (제조1,2,3,4,5공장) */}
        {plantItems.length > 0 && (
          <FormControl size="small" fullWidth>
            <InputLabel shrink sx={{ fontSize: 12 }}>
              공장
            </InputLabel>
            <Select
              value={currentPlant?.mapLocationId ?? ''}
              label="공장"
              displayEmpty
              onChange={(e) => {
                if (e.target.value) handlePlantSelect(e.target.value as string);
              }}
              sx={{ fontSize: 13, backgroundColor: '#fff' }}
            >
              <MenuItem value="" sx={{ fontSize: 13, color: 'text.disabled' }}>
                선택
              </MenuItem>
              {plantItems.map((item) => (
                <MenuItem key={item.id} value={item.mapLocationId ?? ''} sx={{ fontSize: 13 }}>
                  {item.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}
      </Box>

      {shouldShowCategorySection && (
        <Box
          sx={{
            borderBottom: '1px solid rgba(0,0,0,0.08)',
            px: 1.5,
            pt: 1.5,
            pb: 2,
            display: 'flex',
            flexDirection: 'column',
            gap: 1.5,
          }}
        >
          <Typography sx={{ fontSize: 13, fontWeight: 600 }}>카테고리 선택</Typography>

          <FormControl size="small" fullWidth disabled={!isCategoryAvailable}>
            <InputLabel shrink sx={{ fontSize: 12 }}>
              Select 1
            </InputLabel>
            <Select
              value={selectedCategory1}
              label="Select 1"
              displayEmpty
              onChange={(e) => {
                const nextId = e.target.value as string;
                const nextItem = categoryRootItems.find((item) => item.id === nextId);
                setSelectedCategory1(nextId);
                setSelectedCategory2('');
                setSelectedCategory3('');
                routeIfLeaf(nextItem);
              }}
              sx={{ fontSize: 13, backgroundColor: '#fff' }}
            >
              <MenuItem value="" sx={{ fontSize: 13, color: 'text.disabled' }}>
                선택
              </MenuItem>
              {categoryRootItems.map((item) => (
                <MenuItem key={item.id} value={item.id} sx={{ fontSize: 13 }}>
                  {item.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" fullWidth disabled={!isCategoryAvailable || !selectedCategory1}>
            <InputLabel shrink sx={{ fontSize: 12 }}>
              Select 2
            </InputLabel>
            <Select
              value={selectedCategory2}
              label="Select 2"
              displayEmpty
              onChange={(e) => {
                const nextId = e.target.value as string;
                const nextItem = level2Items.find((item) => item.id === nextId);
                setSelectedCategory2(nextId);
                setSelectedCategory3('');
                routeIfLeaf(nextItem);
              }}
              sx={{ fontSize: 13, backgroundColor: '#fff' }}
            >
              <MenuItem value="" sx={{ fontSize: 13, color: 'text.disabled' }}>
                선택
              </MenuItem>
              {level2Items.map((item) => (
                <MenuItem key={item.id} value={item.id} sx={{ fontSize: 13 }}>
                  {item.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" fullWidth disabled={!isCategoryAvailable || !selectedCategory2}>
            <InputLabel shrink sx={{ fontSize: 12 }}>
              Select 3
            </InputLabel>
            <Select
              value={selectedCategory3}
              label="Select 3"
              displayEmpty
              onChange={(e) => {
                const nextId = e.target.value as string;
                const nextItem = level3Items.find((item) => item.id === nextId);
                setSelectedCategory3(nextId);
                routeIfLeaf(nextItem);
              }}
              sx={{ fontSize: 13, backgroundColor: '#fff' }}
            >
              <MenuItem value="" sx={{ fontSize: 13, color: 'text.disabled' }}>
                선택
              </MenuItem>
              {level3Items.map((item) => (
                <MenuItem key={item.id} value={item.id} sx={{ fontSize: 13 }}>
                  {item.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      )}

      {/* 메뉴 트리 */}
      <Box sx={{ overflow: 'auto', flexGrow: 1, py: 1 }}>
        <List disablePadding>
          {menuItemsToShow.map((item) => (
            <MenuItemButton
              key={item.id}
              item={item}
              openItems={openItems}
              onToggle={handleMenuToggle}
            />
          ))}
        </List>
      </Box>
    </Drawer>
  );
}
