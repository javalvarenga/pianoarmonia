import React from 'react';
import { 
  ThemeProvider, 
  CssBaseline, 
  Box, 
  AppBar, 
  Toolbar, 
  Typography, 
  Container 
} from '@mui/material';
import { Outlet } from 'react-router-dom';
import HeaderSearch from './HeaderSearch.jsx';
import NoteButton from './NoteButton.jsx';
import { theme } from '../theme';

const Layout = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <AppBar position="fixed" sx={{ 
          zIndex: (theme) => theme.zIndex.drawer + 1, 
          backgroundColor: (theme) => `rgba(240, 242, 245, 0.7)`, 
          color: 'text.primary', 
          boxShadow: '0px 2px 4px rgba(0,0,0,0.05)',
          borderBottom: '1px solid rgba(0,0,0,0.1)',
          backdropFilter: 'blur(10px)',
          webkitBackdropFilter: 'blur(10px)',
        }}>
          <Toolbar sx={{ justifyContent: 'center', gap: 2 }}>
            <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 600 }}>
              PianoArmonia
            </Typography>
            <HeaderSearch />
          </Toolbar>
        </AppBar>
        
        <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 3 }, mt: 8 }}>
          <Container maxWidth="lg">
            <Outlet />
          </Container>
        </Box>
        
        <NoteButton />
      </Box>
    </ThemeProvider>
  );
};

export default Layout;
