import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShieldAlert, MapPinned, BookOpen, ChevronRight, Filter } from 'lucide-react'
import { fetchCatalog, fetchRecentSightings, fetchStats } from '../lib/queries'
import { useFetch } from '../lib/useFetch'
import Landing from './Landing'
import { useLoadMore } from '../lib/useLoadMore'
import LoadMoreButton from '../components/LoadMoreButton'
import { useAuth } from '../context/useAuth'
import { useSightingFilters } from '../lib/useSightingFilters'
import SpeciesCardLink from '../components/SpeciesCardLink'
import { ListSkeleton } from '../components/Skeletons'
import InstallBanner from '../components/InstallBanner'
import SightingFilterPanel from '../components/SightingFilterPanel'
import SightingListItem from '../components/SightingListItem'

const PAGE_SIZE = 30

/** Espécies que o guia destaca como as mais comuns ou de maior porte na Paraíba. */
const FEATURED_SPECIES = [
  'Bothrops erythromelas',
  'Crotalus durissus',
  'Micrurus bonita',
  'Bothrops leucurus',
]

export default function Home() {
  const { isAuthenticated, loading: authLoading } = useAuth()
  const [showFilters, setShowFilters] = useState(false)
  const {
    items: recent,
    loading: recentLoading,
    hasMore,
    loadMore,
  } = useLoadMore(
    (limit) => (isAuthenticated ? fetchRecentSightings(limit) : Promise.resolve([])),
    PAGE_SIZE,
    `recent:${isAuthenticated}`,
  )
  const { data: stats = null } = useFetch(
    () => (isAuthenticated ? fetchStats() : Promise.resolve(null)),
    `stats:${isAuthenticated}`,
  )
  const { data: catalog = [] } = useFetch(
    () => (isAuthenticated ? fetchCatalog() : Promise.resolve([])),
    `catalog:${isAuthenticated}`,
  )
  const loading = isAuthenticated && recentLoading

  const f = useSightingFilters(recent)

  if (authLoading) return null

  if (!isAuthenticated) return <Landing />

  /* ── DASHBOARD (autenticado) ── */
  const featured = FEATURED_SPECIES.flatMap((name) =>
    catalog.filter((c) => c.scientific_name === name),
  )
  return (
    <div style={{ paddingBottom: '1rem' }}>
      <div className="home-hero-banner">
        <p className="home-hero-eyebrow">Caderno de campo · Paraíba</p>
        <h1 className="home-hero-title">É uma cobra venenosa?</h1>
      </div>
      <div style={{ paddingTop: '1rem' }}>
        <InstallBanner />
      </div>
      {stats && (
        <div className="stat-grid" style={{ padding: '1rem 1.1rem 0', marginBottom: 0 }}>
          <Link to="/explorar?tab=registros" className="stat-box stat-box-link">
            <span className="n">{stats.total_sightings}</span>
            <span className="l">avistamentos</span>
          </Link>
          <Link to="/explorar" className="stat-box stat-box-link">
            <span className="n">{stats.total_species}</span>
            <span className="l">espécies</span>
          </Link>
          <Link to="/mapa" className="stat-box stat-box-link">
            <span className="n">{stats.municipalities}</span>
            <span className="l">municípios</span>
          </Link>
        </div>
      )}
      <div className="home-quick-actions">
        <Link to="/registrar" className="btn btn-vermelho home-quick-action">
          <span style={{ fontSize: '1.3rem' }}>📷</span>
          <span className="home-quick-action-label">Registrar</span>
        </Link>
        <Link
          to="/guia"
          className="btn btn-secondary home-quick-action home-quick-action-secondary"
        >
          <BookOpen size={20} color="var(--vermelho)" />
          <span className="home-quick-action-label" style={{ color: 'var(--preto)' }}>
            Guia
          </span>
        </Link>
      </div>
      <div className="section-title">
        <h2>Espécies em destaque</h2>
        <Link to="/explorar">
          ver todas <ChevronRight size={12} className="icon-inline" />
        </Link>
      </div>
      <div className="species-grid mb-lg">
        {featured.map((species) => (
          <SpeciesCardLink species={species} key={species.id} />
        ))}
      </div>
      <div className="section-title">
        <h2>Avistamentos recentes</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
          <button
            className="btn btn-outline btn-sm btn-auto rounded"
            onClick={() => setShowFilters((v) => !v)}
          >
            <Filter size={13} /> Filtros{f.activeFilterCount > 0 ? ` (${f.activeFilterCount})` : ''}
          </button>
          <Link to="/explorar?tab=registros">
            ver todos <ChevronRight size={12} style={{ verticalAlign: '-2px' }} />
          </Link>
        </div>
      </div>
      {showFilters && (
        <div style={{ padding: '0 1.1rem' }}>
          <SightingFilterPanel f={f} onClose={() => setShowFilters(false)} />
        </div>
      )}
      <div className="sighting-list mb-md">
        {f.filtered.map((r) => (
          <SightingListItem sighting={r} key={r.id} />
        ))}
        {loading && recent.length === 0 && <ListSkeleton rows={3} />}
        {!loading && f.filtered.length === 0 && (
          <p className="center-note">
            {recent.length === 0
              ? 'Ainda não há avistamentos publicados.'
              : 'Nenhum avistamento corresponde aos filtros selecionados.'}
          </p>
        )}
        <LoadMoreButton
          visible={hasMore}
          loading={loading && recent.length > 0}
          onClick={loadMore}
        />
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '0.6rem',
          padding: '0 1.1rem',
        }}
      >
        <Link to="/mapa" className="btn btn-secondary rounded-md">
          <MapPinned size={16} /> Mapa
        </Link>
        <Link to="/guia/como-evitar-acidentes" className="btn btn-secondary rounded-md">
          <ShieldAlert size={16} /> Socorros
        </Link>
      </div>
    </div>
  )
}
