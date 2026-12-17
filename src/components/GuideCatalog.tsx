import { Link } from 'react-router-dom'
import { GUIDE_SECTIONS } from '../content/guide'
import { speciesThumb } from '../lib/images'
import type { SpeciesCard } from '../lib/queries'
import SpeciesStamp from './SpeciesStamp'

/** Seções do guia que descrevem espécies (as demais são texto corrido). */
const SPECIES_SECTIONS = [
  'importancia-medica',
  'elapidae',
  'corais-falsas-corais',
  'outras-especies',
]

/** Espécies do catálogo que o guia cita sem título próprio: entram antes da espécie indicada. */
const INSERT_BEFORE: Record<string, string[]> = { 'Oxyrhopus guibei': ['Oxyrhopus trigeminus'] }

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
 * Catálogo de espécies. Sem busca, segue a organização do guia (família e gênero); com busca,
 * mostra só as espécies encontradas. Espécies cadastradas depois, que não constam no guia,
 * aparecem ao final.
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
  const flushRow = (key: string) => {
    if (row.length > 0) nodes.push(<Grid species={row} key={`row-${key}`} />)
    row = []
  }
  const place = (scientificName: string) => {
    const match = bySciName.get(scientificName)
    if (match && !placed.has(match.id)) {
      row.push(match)
      placed.add(match.id)
    }
  }

  for (const section of GUIDE_SECTIONS.filter((s) => SPECIES_SECTIONS.includes(s.slug))) {
    section.blocks.forEach((block, index) => {
      const key = `${section.slug}-${index}`
      if (block.type === 'species') {
        INSERT_BEFORE[block.scientificName]?.forEach(place)
        place(block.scientificName)
      } else if (block.type === 'title' || block.type === 'family' || block.type === 'genus') {
        flushRow(key)
        nodes.push(
          block.type === 'genus' ? (
            <h3 className="guide-heading-2" key={key}>
              {block.text}
            </h3>
          ) : (
            <h2 className="guide-heading-1" key={key}>
              {block.text}
            </h2>
          ),
        )
      }
    })
    flushRow(section.slug)
  }

  const others = species.filter((s) => !placed.has(s.id))
  if (others.length > 0) nodes.push(<Grid species={others} key="others" />)
  if (nodes.length === 0) return <p className="center-note">Nenhuma espécie encontrada.</p>
  return <div className="catalog-list">{nodes}</div>
}
