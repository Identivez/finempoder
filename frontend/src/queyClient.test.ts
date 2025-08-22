// ruta: /home/tu_usuario/finempoder/frontend/src/queryClient.test.ts
import { queryClient } from './queryClient';

describe('queryClient', () => {
  it('instancia con opciones por defecto', () => {
    // que exista y tenga métodos básicos
    expect(queryClient).toBeDefined();
    expect(typeof queryClient.getQueryData).toBe('function');
  });
});
