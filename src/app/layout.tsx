'use client';

import './globals.css';
import './fonts.css';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from '@/shared/config/theme';
import { AlarmProvider } from '@/features/alarm/model/AlarmContext';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <AlarmProvider>{children}</AlarmProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
