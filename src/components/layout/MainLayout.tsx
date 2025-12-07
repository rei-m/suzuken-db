'use client';

import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Header from './Header';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import { DRAWER_WIDTH } from '@/constants/navigation';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Box sx={{ display: 'flex' }}>
      <Header />
      <Sidebar />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
          pb: { xs: 10, md: 3 },
        }}
      >
        <Toolbar />
        {children}
      </Box>
      <BottomNav />
    </Box>
  );
}
