import { createTheme, ThemeOptions } from '@mui/material/styles';

const commonTheme = {
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 600,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 600,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 500,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 500,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 500,
          padding: '8px 16px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        },
      },
    },
  },
};

const lightTheme: ThemeOptions = {
  ...commonTheme,
  palette: {
    mode: 'light',
    primary: {
      main: '#6B46C1', // Purple
      light: '#9F7AEA',
      dark: '#553C9A',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#805AD5', // Lighter Purple
      light: '#B794F4',
      dark: '#6B46C1',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#F7FAFC',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#2D3748',
      secondary: '#4A5568',
    },
    error: {
      main: '#E53E3E',
    },
    warning: {
      main: '#DD6B20',
    },
    success: {
      main: '#38A169',
    },
    info: {
      main: '#3182CE',
    },
  },
};

const darkTheme: ThemeOptions = {
  ...commonTheme,
  palette: {
    mode: 'dark',
    primary: {
      main: '#9F7AEA', // Lighter Purple for dark mode
      light: '#B794F4',
      dark: '#805AD5',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#B794F4', // Even lighter Purple for dark mode
      light: '#E9D8FD',
      dark: '#9F7AEA',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#1A202C',
      paper: '#2D3748',
    },
    text: {
      primary: '#F7FAFC',
      secondary: '#E2E8F0',
    },
    error: {
      main: '#FC8181',
    },
    warning: {
      main: '#F6AD55',
    },
    success: {
      main: '#68D391',
    },
    info: {
      main: '#63B3ED',
    },
  },
};

export const getTheme = (mode: 'light' | 'dark') => createTheme(mode === 'light' ? lightTheme : darkTheme); 