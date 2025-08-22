
import { useEffect, useMemo, useState } from 'react';
import { db, type Gasto } from '../db/indexedDB';
import {
  Box, Card, CardContent, Typography, TextField, Button, Stack, Divider,
  List, ListItem, ListItemText
} from '@mui/material';

export const PresupuestoPage = () => {
  const [gastos, setGastos] = useState<Gasto[]>([]);
  const [categoria, setCategoria] = useState('');
  const [monto, setMonto] = useState<number>(0);

  // Seed mock si db vacía
  useEffect(() => {
    (async () => {
      const count = await db.gastos.count();
      if (count === 0) {
        await db.gastos.bulkAdd([
          { categoria: 'Alimentación', monto: 1200, fecha: new Date().toISOString() },
          { categoria: 'Transporte', monto: 600, fecha: new Date().toISOString() },
          { categoria: 'Entretenimiento', monto: 400, fecha: new Date().toISOString() },
        ]);
      }
      const all = await db.gastos.toArray();
      setGastos(all);
    })();
  }, []);

  const total = useMemo(() => gastos.reduce((acc, g) => acc + g.monto, 0), [gastos]);

  const agregar = async () => {
    if (!categoria || !monto || monto <= 0) return;
    await db.gastos.add({ categoria, monto, fecha: new Date().toISOString() });
    const all = await db.gastos.toArray();
    setGastos(all);
    setCategoria('');
    setMonto(0);
  };

  return (
    <Stack spacing={2}>
      <Typography variant="h5">Presupuesto</Typography>
      <Card>
        <CardContent>
          <Typography variant="subtitle1" gutterBottom>
            Agrega un gasto (datos locales en IndexedDB, offline)
          </Typography>
          <Stack direction="row" spacing={2} alignItems="center">
            <TextField
              label="Categoría"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              size="small"
            />
            <TextField
              label="Monto (MXN)"
              type="number"
              value={monto || ''}
              onChange={(e) => setMonto(Number(e.target.value))}
              size="small"
              inputProps={{ min: 0 }}
            />
            <Button variant="contained" onClick={agregar} aria-label="Agregar gasto">
              Agregar
            </Button>
          </Stack>
          <Divider sx={{ my: 2 }} />
          <Typography variant="subtitle2">Total mensual: ${total.toFixed(2)} MXN</Typography>
          <List dense>
            {gastos.map((g) => (
              <ListItem key={g.id}>
                <ListItemText primary={`${g.categoria} - $${g.monto.toFixed(2)}`} secondary={new Date(g.fecha).toLocaleDateString('es-MX')} />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>
    </Stack>
  );
};
