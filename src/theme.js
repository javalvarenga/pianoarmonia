import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
    palette: {
      primary: {
        main: '#4a69bd', // Deep royal blue for a more polished look
      },
      secondary: {
        main: '#8e44ad', // Richer amethyst purple
      },
      background: {
        default: '#f0f4f8', // Crisp, clean ice-white blue
        paper: 'rgba(255, 255, 255, 0.4)', // Slightly more opaque for better readability with heavy blur
      },
      text: {
        primary: '#1a2a3a', // Deep charcoal navy for maximum contrast
        secondary: '#546e7a',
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
          transition: 'all 0.2s ease-in-out',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backdropFilter: 'blur(10px)',
          backgroundColor: 'rgba(255, 255, 255, 0.6)',
          boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
          border: '1px solid rgba(255, 255, 255, 0.18)',
        },
      },
    },
  },
});
