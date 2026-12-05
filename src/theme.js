import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#a2d2ff', // Pastel Blue
    },
    secondary: {
      main: '#ffafcc', // Pastel Pink
    },
    background: {
      default: '#fdfcf0', // Creamy white
      paper: '#ffffff',
    },
    text: {
      primary: '#4a4a4a',
      secondary: '#7a7a7a',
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
        },
      },
    },
  },
});
