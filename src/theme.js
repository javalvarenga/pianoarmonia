import { createTheme } from '@mui/material/styles';

// Define glass variables in a separate constant or we can inject them into the global CSS via theme components
// Since the goal asks for glass CSS variables to be defined and exported, 
// we'll export them as a constant and also apply them to the theme.

export const glassStyles = {
  '--glass-bg': 'rgba(255, 255, 255, 0.3)',
  '--glass-filter': 'blur(10px)',
  '--glass-border': 'rgba(255, 255, 255, 0.2)',
};

export const theme = createTheme({
  palette: {
    primary: {
      main: '#4A90E2', // Serene Blue
    },
    secondary: {
      main: '#A29BFE', // Soft Lavender
    },
    background: {
      default: '#EBF2FA', // Airy Sky
      paper: 'var(--glass-bg)',
    },
    text: {
      primary: '#2C3E50',
      secondary: '#576574',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h6: {
      fontWeight: 500,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          boxShadow: '0px 2px 10px rgba(0,0,0,0.05)',
          backdropFilter: 'var(--glass-filter)',
          backgroundColor: 'var(--glass-bg)',
          border: '1px solid var(--glass-border)',
        },
      },
    },
  },
});
