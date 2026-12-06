import type { Book, BookId, BookPage } from '../types'
import { analise } from './analise'
import { ciencia } from './ciencia'
import { engenharia } from './engenharia'

/** Ordem da trilogia na estante. */
export const books: Book[] = [engenharia, ciencia, analise]

export const getBook = (id: string): Book | undefined => books.find((b) => b.id === id)

/** Monta a sequência de páginas de um livro: capa, sumário, (história + desafio) por capítulo, fim. */
export function buildPages(book: Book): BookPage[] {
  const pages: BookPage[] = [
    { kind: 'cover', id: `${book.id}:cover`, title: 'Capa' },
    { kind: 'toc', id: `${book.id}:toc`, title: 'Sumário' },
  ]
  for (const chapter of book.chapters) {
    pages.push({ kind: 'story', chapter, id: `${chapter.id}:story`, title: `Cap. ${chapter.number} · ${chapter.title}` })
    pages.push({ kind: 'game', chapter, id: `${chapter.id}:game`, title: `Desafio · ${chapter.game.title}` })
  }
  pages.push({ kind: 'end', id: `${book.id}:end`, title: 'Fim da jornada' })
  return pages
}

export const pagesByBook: Record<BookId, BookPage[]> = {
  engenharia: buildPages(engenharia),
  ciencia: buildPages(ciencia),
  analise: buildPages(analise),
}
