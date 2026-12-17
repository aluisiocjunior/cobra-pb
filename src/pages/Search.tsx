import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Search as SearchIcon } from 'lucide-react'
import { GUIDE_SECTIONS } from '../content/guide'
import { fetchCatalog } from '../lib/queries'
import { useFetch } from '../lib/useFetch'
import SpeciesCardLink from '../components/SpeciesCardLink'

/** Remove acentos e maiúsculas para comparar textos. */
const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

/** Trecho do texto ao redor da primeira ocorrência da busca. */
function snippet(text: string, term: string): string {
  const at = Math.max(0, normalize(text).indexOf(term) - 40)
  const piece = text.slice(at, at + 110).trim()
  return `${at > 0 ? '…' : ''}${piece}${text.length > at + 110 ? '…' : ''}`
}

interface GuideHit {
  slug: string
  sectionLabel: string
  text: string
}

function searchGuide(term: string): GuideHit[] {
  const hits: GuideHit[] = []
  for (const section of GUIDE_SECTIONS) {
    let count = 0
    for (const block of section.blocks) {
      const text = block.type === 'figure' ? (block.caption ?? '') : block.text
      if (text && normalize(text).includes(term) && count < 3) {
        hits.push({ slug: section.slug, sectionLabel: section.label, text: snippet(text, term) })
        count++
      }
    }
  }
  return hits.slice(0, 12)
}

/** Busca global: espécies do catálogo e trechos do guia. */
export default function Search() {
  const [query, setQuery] = useState('')
  const { data: catalog = [] } = useFetch(fetchCatalog, 'catalog')
  const term = normalize(query.trim())
  const enabled = term.length >= 2

  const species = useMemo(
    () =>
      enabled
        ? catalog.filter((s) => normalize(`${s.common_name} ${s.scientific_name}`).includes(term))
        : [],
    [catalog, enabled, term],
  )
  const guide = useMemo(() => (enabled ? searchGuide(term) : []), [enabled, term])

  return (
    <div className="page">
      <div className="field search-field">
        <SearchIcon size={16} className="search-icon" />
        <input
          className="input"
          type="search"
          autoFocus
          placeholder="Buscar espécie ou assunto do guia…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {!enabled && <p className="center-note">Digite ao menos 2 letras.</p>}
      {enabled && species.length === 0 && guide.length === 0 && (
        <p className="center-note">Nada encontrado.</p>
      )}

      {species.length > 0 && (
        <>
          <h2 className="guide-heading-2">Espécies</h2>
          <div className="species-grid search-species">
            {species.map((s) => (
              <SpeciesCardLink species={s} key={s.id} />
            ))}
          </div>
        </>
      )}

      {guide.length > 0 && (
        <>
          <h2 className="guide-heading-2">Guia</h2>
          <ul className="search-hits">
            {guide.map((hit, index) => (
              <li key={`${hit.slug}-${index}`}>
                <Link to={`/guia/${hit.slug}`}>
                  <span className="search-hit-section">
                    <BookOpen size={12} className="icon-inline" /> {hit.sectionLabel}
                  </span>
                  {hit.text}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
