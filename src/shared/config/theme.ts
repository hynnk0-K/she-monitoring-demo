'use client';

import { createTheme } from '@mui/material/styles';

// 데모 제조 브랜드 컬러
export const demoColors = {
  // Primary Colors
  demoBlue: '#003d7a', // 데모 블루 (메인)
  demoSkyBlue: '#00aad2', // 데모 스카이 블루
  demoNavy: '#002c5f', // 데모 네이비 (어두운 블루)

  // Secondary Colors
  demoSilver: '#c8c8c8', // 데모 실버
  demoGray: '#6e6e6e', // 데모 그레이
  demoLightGray: '#f5f5f5', // 데모 라이트 그레이

  // Accent Colors
  white: '#ffffff',
  black: '#000000',

  // Status Colors
  success: '#28a745',
  warning: '#ffc107',
  error: '#dc3545',
  info: '#00aad2',
};

// MUI 테마 생성
const theme = createTheme({
  typography: {
    fontFamily: [
      'NanumGothic',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),

    // 서브 폰트 (고딕체)
    body2: {
      fontFamily: ['NanumGothic', 'Malgun Gothic', 'sans-serif'].join(','),
    },
    caption: {
      fontFamily: ['NanumGothic', 'Malgun Gothic', 'sans-serif'].join(','),
    },
  },
  palette: {
    primary: {
      main: demoColors.demoBlue,
      dark: demoColors.demoNavy,
      light: demoColors.demoSkyBlue,
      contrastText: demoColors.white,
    },
    secondary: {
      main: demoColors.demoSkyBlue,
      contrastText: demoColors.white,
    },
    grey: {
      100: demoColors.demoLightGray,
      300: demoColors.demoSilver,
      600: demoColors.demoGray,
    },
    success: {
      main: demoColors.success,
    },
    warning: {
      main: demoColors.warning,
    },
    error: {
      main: demoColors.error,
    },
    info: {
      main: demoColors.info,
    },
    background: {
      default: demoColors.white,
      paper: demoColors.white,
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: demoColors.demoBlue,
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: demoColors.demoLightGray,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none', // 버튼 텍스트 대문자 변환 비활성화
          fontWeight: 500,
        },
      },
    },
  },
});

export default theme;
