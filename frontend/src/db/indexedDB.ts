import Dexie, { type EntityTable } from 'dexie';

export interface Gasto {
  id?: number;
  categoria: string;
  monto: number;
  fecha: string; // ISO
}

export class FinDB extends Dexie {
  gastos!: EntityTable<Gasto, 'id'>;

  constructor() {
    super('finempoder-db');
    this.version(1).stores({
      gastos: '++id, categoria, monto, fecha',
    });
  }
}

export const db = new FinDB();