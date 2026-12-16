import { Link } from 'react-router-dom'
import { CATALOG_ENTRIES } from '../content/guide'
import { speciesThumb } from '../lib/images'
import type { SpeciesCard } from '../lib/queries'
import SpeciesStamp from './SpeciesStamp'

function Card({ species }: { species: SpeciesCard }) {
  return (
    <Link to={`/explorar/especie/${species.id}`} className="species-card">
      <div className="thumb">
        {species.image_url && (
          <img
            src={speciesThumb(species.image_url) ?? undefined}
            alt={species.common_name}
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
      <div className="body">
        <div className="common">{species.common_name}</div>
        <div className="sci">{species.scientific_name}</div>
        <SpeciesStamp venomous={species.venomous} confirmed size="sm" />
      </div>
    </Link>
  )
}

function Grid({ species }: { species: SpeciesCard[] }) {
  return (
    <div className="species-grid">
      {species.map((s) => (
        <Card species={s} key={s.id} />
      ))}
    </div>
  )
}

/**
 * Catálogo de espécies. Sem busca, segue a organização do guia (família, gênero e textos de
 * abertura); com busca, mostra só as espécies encontradas. Espécies cadastradas depois, que não
 * constam no guia, aparecem ao final.
 */
export default function GuideCatalog({
  species,
  query,
}: {
  species: SpeciesCard[]
  query: string
}) {
  const term = query.trim().toLowerCase()
  if (term) {
    const found = species.filter((s) =>
      `${s.common_name}${s.scientific_name}`.toLowerCase().includes(term),
    )
    return found.length > 0 ? (
      <Grid species={found} />
    ) : (
      <p className="center-note">Nenhuma espécie encontrada.</p>
    )
  }

  const bySciName = new Map(species.map((s) => [s.scientific_name, s]))
  const placed = new Set<string>()
  const nodes: React.ReactNode[] = []
  let row: SpeciesCard[] = []
  const flushRow = (key: number) => {
    if (row.length > 0) nodes.push(<Grid species={row} key={`row-${key}`} />)
    row = []
  }

  CATALOG_ENTRIES.forEach((entry, index) => {
    if (entry.type === 'species') {
      const match = bySciName.get(entry.scientificName)
      if (match) {
        row.push(match)
        placed.add(match.id)
      }
      return
    }
    flushRow(index)
    if (entry.type === 'heading') {
      nodes.push(
        entry.level === 1 ? (
          <h2 className="guide-heading-1" key={index}>
            {entry.text}
          </h2>
        ) : (
          <h3 className="guide-heading-2" key={index}>
            {entry.text}
          </h3>
        ),
      )
    } else {
      nodes.push(
        <p className="guide-text" key={index}>
          {entry.text}
        </p>,
      )
    }
  })
  flushRow(CATALOG_ENTRIES.length)

  const others = species.filter((s) => !placed.has(s.id))
  if (others.length > 0) nodes.push(<Grid species={others} key="others" />)
  if (nodes.length === 0) return <p className="center-note">Nenhuma espécie encontrada.</p>
  return <>{nodes}</>
}
