// ruta: /home/tu_usuario/finempoder/frontend/src/routes/PresupuestoPage.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { PresupuestoPage } from './PresupuestoPage';
import '@testing-library/jest-dom';

describe('PresupuestoPage', () => {
  it('muestra título y permite agregar un gasto', async () => {
    render(<PresupuestoPage />);
    expect(screen.getByText(/Presupuesto/i)).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Categoría'), { target: { value: 'Prueba' } });
    fireEvent.change(screen.getByLabelText('Monto \\(MXN\\)'), { target: { value: '123' } });
    fireEvent.click(screen.getByRole('button', { name: /Agregar gasto/i }));
    // Nota: Dexie es async; en pruebas reales se mockea o se espera al listado.
    expect(await screen.findByText(/Prueba - \$123\.00/)).toBeInTheDocument();
  });
});
