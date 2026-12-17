import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShieldAlert, MapPinned, BookOpen, ChevronRight, Compass, Filter } from 'lucide-react'
import { fetchRecentSightings, fetchStats } from '../lib/queries'
import { useFetch } from '../lib/useFetch'
import { useLoadMore } from '../lib/useLoadMore'
import LoadMoreButton from '../components/LoadMoreButton'
import { useAuth } from '../context/useAuth'
import { useSightingFilters } from '../lib/useSightingFilters'
import SpeciesStamp from '../components/SpeciesStamp'
import InstallBanner from '../components/InstallBanner'
import SightingFilterPanel from '../components/SightingFilterPanel'
import SightingListItem from '../components/SightingListItem'
import { formatSightingDateTime } from '../lib/format'

const HERO_COVER = '/images/hero-cover.webp'
const PAGE_SIZE = 30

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
  const loading = isAuthenticated && recentLoading

  const f = useSightingFilters(recent)

  if (authLoading) return null

  /* ── LANDING (visitante não autenticado) ── */
  if (!isAuthenticated)
    return (
      <div className="hero-landing">
        <div className="hero-cover-wrap">
          <img
            src={HERO_COVER}
            alt="É uma cobra venenosa? Saiba identificar cobras peçonhentas e opções de primeiros socorros."
            className="hero-cover-img"
            width={972}
            height={1742}
            fetchPriority="high"
          />
          <Link to="/entrar" className="hero-cover-cta" aria-label="Entrar" />
        </div>
        <div className="hero-below">
          <p className="hero-signup">
            Não tem conta? <Link to="/cadastrar">Cadastre-se gratuitamente</Link>
          </p>
          <Link to="/explorar" className="hero-secondary-link" style={{ marginBottom: '0.9rem' }}>
            <Compass size={14} /> Explorar catálogo de espécies
          </Link>
          <Link to="/guia/identificacao" className="hero-secondary-link">
            <BookOpen size={14} /> Como saber se uma cobra é peçonhenta?
          </Link>
        </div>
      </div>
    )

  /* ── DASHBOARD (autenticado) ── */
  const featured = f.filtered.slice(0, 4)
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
            <span className="l">registros</span>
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
        <Link to="/explorar?tab=registros">
          ver todos <ChevronRight size={12} style={{ verticalAlign: '-2px' }} />
        </Link>
      </div>
      {loading ? (
        <p className="center-note">Carregando…</p>
      ) : (
        <div className="species-grid" style={{ marginBottom: '1.4rem' }}>
          {featured.map((r) => (
            <Link to={`/registro/${r.id}`} className="species-card" key={r.id}>
              <div className="thumb">
                {r.primary_photo_url && (
                  <img src={r.primary_photo_url} alt={r.species_display_name ?? ''} />
                )}
              </div>
              <div className="body">
                <div className="common">
                  {r.species_display_name ?? r.reported_name ?? 'Não identificada'}
                </div>
                <div className="sci" style={{ fontStyle: 'normal' }}>
                  {[
                    r.municipio ?? '—',
                    formatSightingDateTime(r.observation_date, r.observation_time),
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </div>
                <SpeciesStamp
                  venomous={r.venomous_display}
                  confirmed={r.identification_confirmed}
                  size="sm"
                />
              </div>
            </Link>
          ))}
          {featured.length === 0 && (
            <p className="center-note" style={{ gridColumn: '1/-1' }}>
              {recent.length === 0
                ? 'Ainda não há registros aprovados.'
                : 'Nenhum registro corresponde aos filtros selecionados.'}
            </p>
          )}
        </div>
      )}
      <div className="section-title">
        <h2>Registros recentes</h2>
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
        {!loading && f.filtered.length === 0 && (
          <p className="center-note">
            {recent.length === 0
              ? 'Ainda não há registros publicados.'
              : 'Nenhum registro corresponde aos filtros selecionados.'}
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
