'use client';

import React from 'react';
import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  IconButton,
} from '@mui/material';
import { ExpandMore } from '@mui/icons-material';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { demoColors } from '@/shared/config/theme';
import type { MenuItem } from '@/shared/config/menu';

interface MenuItemButtonProps {
  item: MenuItem;
  openItems: Record<string, boolean>;
  onToggle: (id: string, item: MenuItem) => void;
  depth?: number;
}

export function MenuItemButton({ item, openItems, onToggle, depth = 0 }: MenuItemButtonProps) {
  const router = useRouter();
  const hasChildren = item.children && item.children.length > 0;
  const isOpen = openItems[item.id] ?? false;
  const isRoot = depth === 0;
  const isDisabled = item.disabled === true;
  const hasLink = !isDisabled && (item.href || item.mapLocationId);
  const linkHref: string = item.mapLocationId
    ? `/?location=${item.mapLocationId}`
    : (item.href ?? '/');

  const handleTextClick = (e: React.MouseEvent) => {
    if (!hasLink) return;
    e.preventDefault();
    e.stopPropagation();
    if (item.mapLocationId) {
      router.replace(`/?location=${item.mapLocationId}`);
    } else if (item.href) {
      router.push(item.href);
    }
  };

  const handleArrowClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (hasChildren) {
      onToggle(item.id, item);
    }
  };

  const textContent = hasLink ? (
    <Box
      component={Link}
      href={linkHref}
      scroll={false}
      onClick={handleTextClick}
      sx={{
        display: 'flex',
        alignItems: 'center',
        flex: 1,
        minWidth: 0,
        cursor: 'pointer',
        textDecoration: 'none',
        color: 'inherit',
      }}
    >
      {item.icon && (
        <ListItemIcon sx={{ minWidth: 40, color: demoColors.demoBlue }}>
          <item.icon size={22} />
        </ListItemIcon>
      )}
      {!item.icon && depth > 0 && <Box component="span" sx={{ width: 40, flexShrink: 0 }} />}
      <ListItemText
        primary={item.label}
        primaryTypographyProps={{
          fontSize: isRoot ? 14 : 13,
          fontWeight: isRoot ? 400 : 400,
          color: 'text.primary',
        }}
      />
    </Box>
  ) : (
    <Box
      onClick={hasChildren && !isDisabled ? () => onToggle(item.id, item) : undefined}
      sx={{
        display: 'flex',
        alignItems: 'center',
        flex: 1,
        minWidth: 0,
        cursor: hasChildren && !isDisabled ? 'pointer' : 'default',
        opacity: isDisabled ? 0.5 : 1,
        color: isDisabled ? 'text.disabled' : 'inherit',
      }}
    >
      {item.icon && (
        <ListItemIcon
          sx={{
            minWidth: 40,
            color: isDisabled ? 'action.disabled' : demoColors.demoBlue,
          }}
        >
          <item.icon size={22} />
        </ListItemIcon>
      )}
      {!item.icon && depth > 0 && <Box component="span" sx={{ width: 40, flexShrink: 0 }} />}
      <ListItemText
        primary={item.label}
        primaryTypographyProps={{
          fontSize: isRoot ? 14 : 13,
          fontWeight: isRoot ? 400 : 400,
          // color: isDisabled ? 'text.disabled' : 'text.primary',
          color: 'text.primary',
        }}
      />
    </Box>
  );

  const content = (
    <ListItemButton
      component="div"
      disabled={isDisabled}
      disableRipple={!!hasChildren || isDisabled}
      sx={{
        pl: isRoot ? 2 : 1 + depth * 2,
        py: 1,
        minHeight: 40,
        backgroundColor: 'transparent',
        borderLeft: '3px solid transparent',
        borderRadius: 0,
        '&:hover': {
          backgroundColor: isDisabled ? 'transparent' : 'rgba(0, 61, 122, 0.06)',
        },
        '&.Mui-selected': {
          backgroundColor: 'rgba(0, 61, 122, 0.08)',
          borderLeftColor: demoColors.demoBlue,
          '&:hover': {
            backgroundColor: 'rgba(0, 61, 122, 0.12)',
          },
        },
        '&.Mui-disabled': {
          opacity: 1,
        },
      }}
    >
      {textContent}
      {hasChildren && (
        <IconButton
          size="small"
          onClick={handleArrowClick}
          sx={{
            p: 0.25,
            '&:hover': { backgroundColor: 'rgba(0, 61, 122, 0.08)' },
          }}
        >
          <ExpandMore
            sx={{
              fontSize: 20,
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s',
              color: demoColors.demoGray,
            }}
          />
        </IconButton>
      )}
    </ListItemButton>
  );

  if (!hasChildren) {
    return <>{content}</>;
  }

  return (
    <>
      {content}
      <Collapse in={isOpen} timeout="auto" unmountOnExit>
        <List component="div" disablePadding sx={{ bgcolor: 'rgba(0, 0, 0, 0.02)' }}>
          {item.children!.map((child) => (
            <MenuItemButton
              key={child.id}
              item={child}
              openItems={openItems}
              onToggle={onToggle}
              depth={depth + 1}
            />
          ))}
        </List>
      </Collapse>
    </>
  );
}
