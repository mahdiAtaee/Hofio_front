'use client'
import './globals.css';
import Providers from "./Providers";
import { StyledEngineProvider } from '@mui/material';

export default function RootLayout({ children }) {

  return (
    <StyledEngineProvider injectFirst>
      <html lang="en" dir="ltr">
        <body>
          <Providers>
            {children}
          </Providers>
        </body>
      </html>
    </StyledEngineProvider>
  );
}
