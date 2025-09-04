// ruta: frontend/src/ui/ErrorBoundary.tsx
import { Component, ReactNode } from 'react';
import { Box, Paper, Typography } from '@mui/material';

type Props = { children: ReactNode };
type State = { hasError: boolean; message?: string; stack?: string };

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };
  static getDerivedStateFromError(error: unknown) {
    return { hasError: true, message: (error as any)?.message, stack: (error as any)?.stack };
  }
  componentDidCatch(error: any, info: any) {
    // También log en consola para inspección
    // eslint-disable-next-line no-console
    console.error('[App error]', error, info);
  }
  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <Box sx={{ p: 3 }}>
        <Paper sx={{ p: 3, borderRadius: 2 }}>
          <Typography variant="h6" gutterBottom>Ocurrió un error en la interfaz</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'pre-wrap' }}>
            {this.state.message || 'Error desconocido'}
          </Typography>
          {this.state.stack && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="caption" sx={{ whiteSpace: 'pre-wrap' }}>{this.state.stack}</Typography>
            </Box>
          )}
        </Paper>
      </Box>
    );
  }
}
