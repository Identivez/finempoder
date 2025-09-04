// ruta: frontend/src/routes/LoginPage.tsx
import { useState } from 'react';
import { Box, Button, Container, TextField, Typography, Alert, CircularProgress, Paper } from '@mui/material';
import { useAuth } from '../auth/AuthProvider';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState('demo@finempoder.mx');
  const [password, setPassword] = useState('Cambio123!');
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await login(email, password);
      navigate('/presupuesto', { replace: true });
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Error al iniciar sesión');
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Paper elevation={2} sx={{ p: 4, borderRadius: '16px' }}>
        <Typography variant="h5" fontWeight={700} gutterBottom>Iniciar sesión</Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <Box component="form" onSubmit={onSubmit} noValidate>
          <TextField
            label="Correo"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            margin="normal"
            required
            autoFocus
          />
          <TextField
            label="Contraseña"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={isLoading}
            sx={{ mt: 2 }}
            startIcon={isLoading ? <CircularProgress size={18} /> : null}
          >
            {isLoading ? 'Entrando…' : 'Entrar'}
          </Button>
        </Box>
        <Typography variant="body2" sx={{ mt: 2, color: 'text.secondary' }}>
          Usuario demo sugerido: demo@finempoder.mx / Cambio123!
        </Typography>
      </Paper>
    </Container>
  );
}
