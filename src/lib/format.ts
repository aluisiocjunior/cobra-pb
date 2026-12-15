/** Formata data e hora de um avistamento (ex.: "03/05/2026 · 14:30"). */
export function formatSightingDateTime(date: string | null, time: string | null): string | null {
  if (!date) return null
  const formatted = new Date(date).toLocaleDateString('pt-BR')
  return time ? `${formatted} · ${time.slice(0, 5)}` : formatted
}
