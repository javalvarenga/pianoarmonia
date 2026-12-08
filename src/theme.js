import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#7aa2f7', // Deeper, more modern blue (Tokyo Night style)
    },
    secondary: {
      main: '#bb9af7', // Soft purple
    },
    background: {
      default: '#f0f2f5', // Slightly cooler, cleaner white
      paper: 'rgba(255, 255, 255, 0.7)', // Semi-transparent for glass effect
    },
    text: {
      primary: '#24283b',
      secondary: '#565f89',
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
          fontWeight: 500,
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
