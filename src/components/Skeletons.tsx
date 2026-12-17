/** Esqueletos de carregamento: mostram a forma do conteúdo enquanto ele chega. */

export function CardGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="species-grid" aria-busy="true" aria-label="Carregando">
      {Array.from({ length: count }, (_, i) => (
        <div className="skeleton skeleton-card" key={i} />
      ))}
    </div>
  )
}

export function ListSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="skeleton-list" aria-busy="true" aria-label="Carregando">
      {Array.from({ length: rows }, (_, i) => (
        <div className="skeleton skeleton-row" key={i} />
      ))}
    </div>
  )
}

/** Tela de detalhe: foto no topo e algumas linhas de texto. */
export function DetailSkeleton() {
  return (
    <div aria-busy="true" aria-label="Carregando">
      <div className="skeleton skeleton-photo" />
      <div className="page stack">
        <div className="skeleton skeleton-line short" />
        <div className="skeleton skeleton-line" />
        <div className="skeleton skeleton-line" />
        <div className="skeleton skeleton-line" />
      </div>
    </div>
  )
}
