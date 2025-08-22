
import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from './ui/AppLayout';
import { PresupuestoPage } from './routes/PresupuestoPage';
import { AhorroPage } from './routes/AhorroPage';
import { InversionPage } from './routes/InversionPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <PresupuestoPage /> },
      { path: 'ahorro', element: <AhorroPage /> },
      { path: 'inversion', element: <InversionPage /> }
    ]
  }
]);
