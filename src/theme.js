import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#8ebae5', // A more sophisticated muted blue
    },
    secondary: {
      main: '#f2a6c2', // A more elegant muted pink
    },
    background: {
      default: '#f8f9fa', // Soft off-white
      paper: 'rgba(255, 255, 255, 0.7)', // Glass effect base
    },
    text: {
      primary: '#2d3436',
      secondary: '#636e72',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h6: {
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 12,
          backdropFilter: 'blur(4px)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backdropFilter: 'blur(12px)',
          backgroundColor: 'rgba(255, 255, 255, 0.6)',
          boxShadow: '0px 8px 32px rgba(0,0,0,0.08)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
        },
      },
    },
  },
});
