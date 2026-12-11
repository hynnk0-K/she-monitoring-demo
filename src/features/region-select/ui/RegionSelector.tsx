'use client';

import { useState, useEffect } from 'react';
import { Box, Paper, Typography, Button, Collapse, Stack, IconButton } from '@mui/material';
import { ExpandMore } from '@mui/icons-material';
import { regions } from '@/entities/location/model/locations';

interface RegionSelectorProps {
  selectedRegion: string;
  onRegionChange: (regionId: string) => void;
  collapsed?: boolean;
}

export function RegionSelector({ selectedRegion, onRegionChange, collapsed }: RegionSelectorProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  useEffect(() => {
    if (collapsed !== undefined) {
      setIsExpanded(!collapsed);
    }
  }, [collapsed]);

  return (
    <Paper
      elevation={3}
      sx={{
        position: 'absolute',
        top: 20,
        left: 20,
        zIndex: 10,
        p: 1,
        minWidth: 200,
      }}
    >
      <Box
        onClick={() => setIsExpanded(!isExpanded)}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          userSelect: 'none',
          mb: isExpanded ? 0.5 : 0,
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 'bold',
            color: '#002c5f',
            fontSize: '1rem',
            p: '2px 0 2px 10px',
          }}
        >
          지역 선택
        </Typography>
        <IconButton
          size="small"
          sx={{
            transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s',
          }}
        >
          <ExpandMore />
        </IconButton>
      </Box>

      <Collapse in={isExpanded}>
        <Stack spacing={1}>
          <Button
            variant={selectedRegion === 'all' ? 'contained' : 'outlined'}
            onClick={() => onRegionChange('all')}
            sx={{
              justifyContent: 'flex-start',
              textTransform: 'none',
              fontWeight: selectedRegion === 'all' ? 'bold' : 'normal',
              color: selectedRegion === 'all' ? '#fff' : '#333',
              backgroundColor: selectedRegion === 'all' ? '#002c5f' : 'transparent',
              borderColor: selectedRegion === 'all' ? '#002c5f' : '#ddd',
              '&:hover': {
                backgroundColor: selectedRegion === 'all' ? '#001d3d' : '#f9f9f9',
                borderColor: '#002c5f',
              },
            }}
          >
            전체 보기
          </Button>
          {regions.map((region) => (
            <Button
              key={region.id}
              variant={selectedRegion === region.id ? 'contained' : 'outlined'}
              onClick={() => onRegionChange(region.id)}
              sx={{
                justifyContent: 'flex-start',
                textTransform: 'none',
                fontWeight: selectedRegion === region.id ? 'bold' : 'normal',
                color: selectedRegion === region.id ? '#fff' : '#333',
                backgroundColor: selectedRegion === region.id ? '#002c5f' : 'transparent',
                borderColor: selectedRegion === region.id ? '#002c5f' : '#ddd',
                '&:hover': {
                  backgroundColor: selectedRegion === region.id ? '#001d3d' : '#f9f9f9',
                  borderColor: '#002c5f',
                },
              }}
            >
              {region.name}
            </Button>
          ))}
        </Stack>
      </Collapse>
    </Paper>
  );
}
