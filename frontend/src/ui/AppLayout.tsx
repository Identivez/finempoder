// ruta: frontend/src/ui/AppLayout.tsx
import { AppBar, Toolbar, Typography, Tabs, Tab, Button, Box } from '@mui/material';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';

export default function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const current = location.pathname.startsWith('/ahorro')
    ? 1
    : location.pathname.startsWith('/inversion')
    ? 2
    : 0;

  return (
    <Box>
      <AppBar position="static">
        <Toolbar sx={{ gap: 2 }}>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>FinEmpoder</Typography>
          <Tabs
            value={current}
            onChange={(_e, v) => {
              navigate(v === 0 ? '/presupuesto' : v === 1 ? '/ahorro' : '/inversion');
            }}
            textColor="inherit"
            indicatorColor="secondary"
          >
            <Tab label="Presupuesto" />
            <Tab label="Ahorro" />
            <Tab label="Inversión" />
          </Tabs>
          {user ? (
            <Button color="inherit" onClick={() => logout()}>Salir</Button>
          ) : (
            <Button color="inherit" onClick={() => navigate('/login')}>Entrar</Button>
          )}
        </Toolbar>
      </AppBar>
      <Box component="main" sx={{ p: 2 }}>
        <Outlet />
      </Box>
    </Box>
  );
}
