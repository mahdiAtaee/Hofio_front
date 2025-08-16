'use client';

import * as React from 'react';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter'
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { createTheme } from '@mui/material';

const theme = createTheme({
  palette: { mode: 'light' },
  // بقیه تنظیمات تم اینجا
});


export default function Providers({ children }) {
  return (
     <AppRouterCacheProvider options={{ enableCssLayer: true, prepend: false }}>
    
      <ThemeProvider theme={theme}>
        {/* <CssBaseline /> */}
        {children}
      </ThemeProvider>
     </AppRouterCacheProvider>
  );
}
