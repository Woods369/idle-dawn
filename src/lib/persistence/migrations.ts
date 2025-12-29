import type { SaveVersion } from '@/types/save';

export const CURRENT_VERSION: SaveVersion = 'v1';

export function needsMigration(data: { version?: string }): boolean {
  return data.version !== CURRENT_VERSION;
}

export function migrateSave(data: unknown): unknown {
  if (typeof data !== 'object' || data === null) throw new Error('Invalid save data');
  const saveData = data as { version?: string };
  if (!saveData.version) return { ...data, version: 'v1' };
  return data;
}
