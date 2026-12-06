import { useLiveQuery } from 'dexie-react-hooks'
import { db, defaultPrefs, type GameRow, type Prefs, type ProgressRow } from '../db'

/** Hooks reativos do IndexedDB: a interface se atualiza sozinha quando os dados mudam. */
export function usePrefs(): Prefs {
  return useLiveQuery(() => db.settings.get('prefs'), []) ?? defaultPrefs
}

export function useAllProgress(): ProgressRow[] {
  return useLiveQuery(() => db.progress.toArray(), []) ?? []
}

export function useAllGames(): GameRow[] {
  return useLiveQuery(() => db.games.toArray(), []) ?? []
}
