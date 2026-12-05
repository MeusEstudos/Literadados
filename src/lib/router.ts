import { useEffect, useState } from 'react'

/** Roteador mínimo por hash (compatível com GitHub Pages e modo offline). */
export type Route =
  | { name: 'shelf' }
  | { name: 'book'; bookId: string; page?: number }
  | { name: 'diary' }
  | { name: 'settings' }

export function parseHash(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  if (parts[0] === 'livro' && parts[1]) {
    const page = parts[2] ? Number(parts[2]) : undefined
    return { name: 'book', bookId: parts[1], page: Number.isFinite(page) ? page : undefined }
  }
  if (parts[0] === 'diario') return { name: 'diary' }
  if (parts[0] === 'ajustes') return { name: 'settings' }
  return { name: 'shelf' }
}

export function toHash(r: Route): string {
  switch (r.name) {
    case 'book':
      return `#/livro/${r.bookId}${r.page !== undefined ? `/${r.page}` : ''}`
    case 'diary':
      return '#/diario'
    case 'settings':
      return '#/ajustes'
    default:
      return '#/'
  }
}

export function navigate(r: Route, replace = false) {
  const h = toHash(r)
  if (replace) history.replaceState(null, '', h)
  else location.hash = h
  if (replace) window.dispatchEvent(new HashChangeEvent('hashchange'))
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(location.hash))
  useEffect(() => {
    const on = () => setRoute(parseHash(location.hash))
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}
