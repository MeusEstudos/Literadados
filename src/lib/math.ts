/** Utilitários numéricos dos mini-jogos (determinísticos, sem dependências). */

export function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function gaussian(rand: () => number) {
  const u = Math.max(rand(), 1e-9)
  const v = rand()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
}

export function shuffle<T>(arr: T[], rand: () => number = Math.random): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export type Pt = { x: number; y: number }

// ---------- K-Means ----------
export function kmeans(points: Pt[], k: number, seed = 7, iters = 30) {
  const rand = mulberry32(seed)
  // inicialização k-means++ (centróides iniciais bem espalhados)
  const centers: Pt[] = [points[Math.floor(rand() * points.length)]]
  while (centers.length < k) {
    const d2 = points.map((p) => Math.min(...centers.map((c) => (p.x - c.x) ** 2 + (p.y - c.y) ** 2)))
    const sum = d2.reduce((s, v) => s + v, 0)
    let r = rand() * sum
    let idx = 0
    for (; idx < d2.length - 1; idx++) {
      r -= d2[idx]
      if (r <= 0) break
    }
    centers.push(points[idx])
  }
  let labels = new Array(points.length).fill(0)
  let cs = centers.map((c) => ({ ...c }))
  for (let it = 0; it < iters; it++) {
    labels = points.map((p) => {
      let best = 0
      let bd = Infinity
      cs.forEach((c, i) => {
        const d = (p.x - c.x) ** 2 + (p.y - c.y) ** 2
        if (d < bd) {
          bd = d
          best = i
        }
      })
      return best
    })
    cs = cs.map((c, i) => {
      const mine = points.filter((_, j) => labels[j] === i)
      if (!mine.length) return c
      return { x: mine.reduce((s, p) => s + p.x, 0) / mine.length, y: mine.reduce((s, p) => s + p.y, 0) / mine.length }
    })
  }
  const inertia = points.reduce((s, p, j) => s + (p.x - cs[labels[j]].x) ** 2 + (p.y - cs[labels[j]].y) ** 2, 0)
  return { centers: cs, labels, inertia }
}

// ---------- Ajuste polinomial (base de Chebyshev, bem condicionada) ----------
function cheb(x: number, deg: number): number[] {
  const t = [1, x]
  for (let k = 2; k <= deg; k++) t.push(2 * x * t[k - 1] - t[k - 2])
  return t.slice(0, deg + 1)
}

function solve(A: number[][], b: number[]): number[] {
  const n = b.length
  const M = A.map((row, i) => [...row, b[i]])
  for (let c = 0; c < n; c++) {
    let p = c
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r
    ;[M[c], M[p]] = [M[p], M[c]]
    const piv = M[c][c] || 1e-12
    for (let r = 0; r < n; r++) {
      if (r === c) continue
      const f = M[r][c] / piv
      for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]
    }
  }
  return M.map((row, i) => row[n] / (row[i] || 1e-12))
}

/** x deve estar em [-1, 1]. Retorna função ajustada. */
export function polyfit(xs: number[], ys: number[], deg: number) {
  const X = xs.map((x) => cheb(x, deg))
  const n = deg + 1
  const A = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => X.reduce((s, r) => s + r[i] * r[j], 0) + (i === j ? 1e-9 : 0)),
  )
  const b = Array.from({ length: n }, (_, i) => X.reduce((s, r, k) => s + r[i] * ys[k], 0))
  const coef = solve(A, b)
  return (x: number) => cheb(x, deg).reduce((s, v, i) => s + v * coef[i], 0)
}

export const mse = (f: (x: number) => number, xs: number[], ys: number[]) =>
  xs.reduce((s, x, i) => s + (f(x) - ys[i]) ** 2, 0) / xs.length

export function formatMs(ms: number): string {
  if (ms < 1000) return `${Math.round(ms)} ms`
  if (ms < 60_000) return `${(ms / 1000).toFixed(1)} s`
  if (ms < 3_600_000) return `${Math.round(ms / 60_000)} min`
  if (ms < 86_400_000) return `${(ms / 3_600_000).toFixed(1)} h`
  return `${(ms / 86_400_000).toFixed(1)} dias`
}
