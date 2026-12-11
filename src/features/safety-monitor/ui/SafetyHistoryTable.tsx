'use client';

import React from 'react';
import {
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from '@mui/material';
import type { SafetyHistoryRecord } from '@/entities/safety/model/types';
import { SEVERITY_COLORS } from '@/shared/config/severityColors';

interface SafetyHistoryTableProps {
  records: SafetyHistoryRecord[];
  selectedZoneId: string | null;
}

export function SafetyHistoryTable({ records, selectedZoneId }: SafetyHistoryTableProps) {
  return (
    <div
      style={{
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 16,
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minHeight: 0,
      }}
    >
      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1, color: '#002c5f' }}>
        화재(연기) 이력
      </Typography>

      <TableContainer className="rounded-md" sx={{ flex: 1, minHeight: 0, overflow: 'auto' }}>
        <Table
          stickyHeader
          size="small"
          sx={{
            fontFamily: 'NanumGothic, NanumGothic, sans-serif',
            '& th, & td': { px: 0 },
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell
                sx={{ fontWeight: 700, backgroundColor: '#f5f5f5', fontFamily: 'inherit', py: 1 }}
                align="center"
              >
                시간
              </TableCell>
              <TableCell
                sx={{ fontWeight: 700, backgroundColor: '#f5f5f5', fontFamily: 'inherit', py: 1 }}
                align="center"
              >
                구역
              </TableCell>
              <TableCell
                sx={{ fontWeight: 700, backgroundColor: '#f5f5f5', fontFamily: 'inherit', py: 1 }}
                align="center"
              >
                측정값
              </TableCell>
              <TableCell
                sx={{ fontWeight: 700, backgroundColor: '#f5f5f5', fontFamily: 'inherit', py: 1 }}
                align="center"
              >
                심각도
              </TableCell>
              <TableCell
                sx={{ fontWeight: 700, backgroundColor: '#f5f5f5', fontFamily: 'inherit', py: 1 }}
                align="center"
              >
                현재상태
              </TableCell>
              <TableCell
                sx={{ fontWeight: 700, backgroundColor: '#f5f5f5', fontFamily: 'inherit', py: 1 }}
                align="center"
              >
                발생기준
              </TableCell>
              <TableCell
                sx={{ fontWeight: 700, backgroundColor: '#f5f5f5', fontFamily: 'inherit', py: 1 }}
              >
                설명
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {records.map((record) => {
              const isHighlighted = selectedZoneId === record.zoneId;
              const chipColor = SEVERITY_COLORS[record.severity] ?? SEVERITY_COLORS['정보'];

              return (
                <TableRow
                  key={record.id}
                  sx={{
                    backgroundColor: isHighlighted ? 'rgba(0, 61, 122, 0.06)' : 'transparent',
                    transition: 'background-color 0.2s',
                  }}
                >
                  <TableCell
                    sx={{ fontSize: '13px', whiteSpace: 'nowrap', fontFamily: 'inherit', py: 1 }}
                    align="center"
                  >
                    {record.timestamp}
                  </TableCell>
                  <TableCell sx={{ fontSize: '13px', fontFamily: 'inherit', py: 1 }} align="center">
                    {record.zone}
                  </TableCell>
                  <TableCell
                    sx={{ fontSize: '13px', fontWeight: 600, fontFamily: 'inherit', py: 1 }}
                    align="center"
                  >
                    {record.value} {record.unit}
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: 'inherit', py: 1 }}>
                    <Chip
                      label={record.severity}
                      size="small"
                      sx={{
                        fontSize: '11px',
                        height: 22,
                        fontFamily: 'inherit',
                        backgroundColor: chipColor,
                        color: 'white',
                        '& .MuiChip-label': { px: 1 },
                      }}
                    />
                  </TableCell>
                  <TableCell align="center" sx={{ fontSize: '13px', fontFamily: 'inherit', py: 1 }}>
                    {record.currentStatus}
                  </TableCell>
                  <TableCell align="center" sx={{ fontSize: '13px', fontFamily: 'inherit', py: 1 }}>
                    {record.occurrenceCriteria}
                  </TableCell>
                  <TableCell
                    sx={{ fontSize: '13px', color: '#6e6e6e', fontFamily: 'inherit', py: 1 }}
                  >
                    {record.description}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
