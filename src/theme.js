import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
    palette: {
      primary: {
        main: '#6a89cc', // A softer, more muted slate blue
      },
      secondary: {
        main: '#b28dbb', // A more sophisticated, muted lavender
      },
      background: {
        default: '#f0f2f5', // Very soft blue-gray
        paper: 'rgba(255, 255, 255, 0.4)', // More transparent for glass
      },
      text: {
        primary: '#34495e',
        secondary: '#7f8c8d',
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
