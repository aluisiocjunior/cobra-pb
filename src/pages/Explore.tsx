import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search, MapPinned, Filter } from 'lucide-react'
import { fetchCatalog, fetchRecentSightings } from '../lib/queries'
import { useFetch } from '../lib/useFetch'
import { useLoadMore } from '../lib/useLoadMore'
import LoadMoreButton from '../components/LoadMoreButton'
import GuideCatalog from '../components/GuideCatalog'
import { useSightingFilters } from '../lib/useSightingFilters'
import SightingFilterPanel from '../components/SightingFilterPanel'
import SightingListItem from '../components/SightingListItem'

const PAGE_SIZE = 30

export default function Explore() {
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') === 'registros' ? 'registros' : 'catalogo'

  const [query, setQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  const catalog = useFetch(fetchCatalog, 'catalog')
  const records = useLoadMore(fetchRecentSightings, PAGE_SIZE, 'records')
  const species = useMemo(() => catalog.data ?? [], [catalog.data])
  const sightings = records.items
  const loading = tab === 'catalogo' ? catalog.loading : records.loading && sightings.length === 0

  const f = useSightingFilters(sightings)

  return (
    <div>
      <div className="page-header pb-sm">
        <h1>Explorar</h1>
      </div>

      <div className="tab-row">
        <button
          className={tab === 'catalogo' ? 'active' : ''}
          onClick={() => setParams({ tab: 'catalogo' })}
        >
          Catálogo
        </button>
        <button
          className={tab === 'registros' ? 'active' : ''}
          onClick={() => setParams({ tab: 'registros' })}
        >
          Registros
        </button>
      </div>

      <div style={{ padding: '0.8rem 1.1rem' }}>
        {tab === 'catalogo' ? (
          <div className="field" style={{ position: 'relative', marginBottom: '0.7rem' }}>
            <Search
              size={16}
              style={{ position: 'absolute', left: 12, top: 13, color: 'var(--cinza-fraco)' }}
            />
            <input
              className="input"
              style={{ paddingLeft: '2.1rem' }}
              placeholder="Buscar espécie…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        ) : (
          <>
            <button
              className="btn btn-outline btn-sm btn-auto"
              style={{ borderRadius: '8px', marginBottom: '0.7rem' }}
              onClick={() => setShowFilters((v) => !v)}
            >
              <Filter size={13} /> Filtros
              {f.activeFilterCount > 0 ? ` (${f.activeFilterCount})` : ''}
            </button>
            {showFilters && <SightingFilterPanel f={f} onClose={() => setShowFilters(false)} />}
          </>
        )}

        <Link to="/mapa" className="btn btn-outline btn-sm btn-auto rounded">
          <MapPinned size={14} /> Ver no mapa
        </Link>
      </div>

      {loading && <p className="center-note">Carregando…</p>}

      {!loading && tab === 'catalogo' && <GuideCatalog species={species} query={query} />}

      {!loading && tab === 'registros' && (
        <div className="sighting-list">
          {f.filtered.map((r) => (
            <SightingListItem sighting={r} showTime={false} key={r.id} />
          ))}
          <LoadMoreButton
            visible={records.hasMore}
            loading={records.loading && sightings.length > 0}
            onClick={records.loadMore}
          />
          {f.filtered.length === 0 && (
            <p className="center-note">
              {sightings.length === 0
                ? 'Nenhum registro publicado ainda.'
                : 'Nenhum registro corresponde aos filtros selecionados.'}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
