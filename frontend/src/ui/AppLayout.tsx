
import { AppBar, Box, Container, Tab, Tabs, Toolbar, Typography } from '@mui/material';
import { Link as RouterLink, Outlet, useLocation } from 'react-router-dom';
import { useMemo } from 'react';

export const AppLayout = () => {
  const { pathname } = useLocation();
  const tab = useMemo(() => {
    if (pathname === '/ahorro') return 1;
    if (pathname === '/inversion') return 2;
    return 0;
  }, [pathname]);

  return (
    <Box>
      <AppBar position="sticky" color="primary">
        <Toolbar>
          <Typography variant="h6" component="div">FinEmpoder</Typography>
        </Toolbar>
        <Tabs value={tab} centered aria-label="Navegación principal">
          <Tab label="Presupuesto" component={RouterLink} to="/" />
          <Tab label="Ahorro" component={RouterLink} to="/ahorro" />
          <Tab label="Inversión" component={RouterLink} to="/inversion" />
        </Tabs>
      </AppBar>
      <Container sx={{ py: 2 }}>
        <Outlet />
      </Container>
    </Box>
  );
};
