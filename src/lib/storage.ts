import AsyncStorage from '@react-native-async-storage/async-storage';

import { createInitialData } from './sample-data';
import type { AppData } from './types';

/**
 * All app data lives under one key in AsyncStorage (on the phone).
 * load() reads it, save() writes it. Both throw on failure so the screens
 * can show an error state instead of failing silently.
 */
const KEY = 'heretohelp:data:v1';

export async function loadData(): Promise<AppData> {
  const raw = await AsyncStorage.getItem(KEY);
  if (raw === null) {
    // First launch: start with the demo neighbors and save them.
    const fresh = createInitialData();
    await saveData(fresh);
    return fresh;
  }
  const parsed = JSON.parse(raw) as AppData;
  if (parsed.version !== 1 || !Array.isArray(parsed.users)) {
    throw new Error('Saved data is in an unknown format.');
  }
  return parsed;
}

export async function saveData(data: AppData): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(data));
}

/** Wipes everything and starts over with the demo data (Profile → Reset app). */
export async function resetData(): Promise<AppData> {
  const fresh = createInitialData();
  await saveData(fresh);
  return fresh;
}
