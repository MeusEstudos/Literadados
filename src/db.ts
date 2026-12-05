import Dexie, { type EntityTable } from 'dexie'
import type { BookId } from './types'

/** Persistência offline (IndexedDB via Dexie): progresso, jogos, anotações e preferências. */

export interface ProgressRow {
  bookId: BookId
  visited: string[]
  lastPage: number
  updatedAt: number
}

export interface GameRow {
  chapterId: string
  bookId: BookId
  completed: boolean
  bestScore: number
  attempts: number
  completedAt?: number
}

export interface NoteRow {
  id?: number
  chapterId: string
  bookId: BookId
  text: string
  createdAt: number
}

export type ReadingTheme = 'dia' | 'sepia' | 'noite'

export interface Prefs {
  key: 'prefs'
  theme: ReadingTheme
  fontScale: number
  sound: boolean
  haptics: boolean
  readerName: string
}

export const defaultPrefs: Prefs = {
  key: 'prefs',
  theme: 'dia',
  fontScale: 1,
  sound: true,
  haptics: true,
  readerName: '',
}

export const db = new Dexie('literadados') as Dexie & {
  progress: EntityTable<ProgressRow, 'bookId'>
  games: EntityTable<GameRow, 'chapterId'>
  notes: EntityTable<NoteRow, 'id'>
  settings: EntityTable<Prefs, 'key'>
}

db.version(1).stores({
  progress: 'bookId, updatedAt',
  games: 'chapterId, bookId',
  notes: '++id, chapterId, bookId, createdAt',
  settings: 'key',
})

export async function markVisited(bookId: BookId, pageId: string, index: number) {
  await db.transaction('rw', db.progress, async () => {
    const row = await db.progress.get(bookId)
    const visited = new Set(row?.visited ?? [])
    visited.add(pageId)
    await db.progress.put({ bookId, visited: [...visited], lastPage: index, updatedAt: Date.now() })
  })
}

export async function recordGame(bookId: BookId, chapterId: string, score: number, completed: boolean) {
  await db.transaction('rw', db.games, async () => {
    const row = await db.games.get(chapterId)
    await db.games.put({
      chapterId,
      bookId,
      completed: (row?.completed ?? false) || completed,
      bestScore: Math.max(row?.bestScore ?? 0, score),
      attempts: (row?.attempts ?? 0) + 1,
      completedAt: completed ? (row?.completedAt ?? Date.now()) : row?.completedAt,
    })
  })
}

export async function savePrefs(patch: Partial<Prefs>) {
  const cur = (await db.settings.get('prefs')) ?? defaultPrefs
  await db.settings.put({ ...cur, ...patch, key: 'prefs' })
}

export async function resetAll() {
  await Promise.all([db.progress.clear(), db.games.clear(), db.notes.clear()])
}
