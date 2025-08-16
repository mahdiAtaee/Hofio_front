import Header from "@/Partials/Home/Header";
import Menu from "@/Partials/Menu";
import { StyledEngineProvider } from '@mui/material';

import './globals.css';

export default function Home() {
  return (

    <div id="root">
      <StyledEngineProvider injectFirst>
        <Menu />
        <Header />
      </StyledEngineProvider>
    </div>
  )
}
