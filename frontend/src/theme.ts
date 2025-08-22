
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#0d47a1' },
    secondary: { main: '#00bfa5' },
    background: { default: '#f7f9fc' }
  },
  typography: {
    fontFamily: 'Inter, system-ui, -apple-system, Roboto, "Helvetica Neue", Arial, "Noto Sans", "Liberation Sans", sans-serif',
    button: { textTransform: 'none' }
  },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 12 } } }
  }
});
