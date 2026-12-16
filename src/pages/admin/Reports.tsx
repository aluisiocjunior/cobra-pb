import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, X, ExternalLink } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useLoadMore } from '../../lib/useLoadMore'
import LoadMoreButton from '../../components/LoadMoreButton'
import { useAuth } from '../../context/useAuth'
import type { SightingStatus, Report } from '../../lib/types'
import { STATUS_LABELS } from '../../lib/types'

interface ReportRow extends Report {
  reporter: { full_name: string } | null
  sighting: {
    id: string
    municipio: string | null
    status: SightingStatus
    suggested: { common_name: string } | null
    confirmed: { common_name: string } | null
  } | null
}

async function fetchReports(limit: number): Promise<ReportRow[]> {
  const { data } = await supabase
    .from('reports')
    .select(
      `id,sighting_id,reporter_id,reason,status,resolved_by,resolved_at,created_at,
      reporter:profiles!reports_reporter_id_fkey(full_name),
      sighting:sightings!reports_sighting_id_fkey(id,municipio,status,suggested:species!sightings_species_id_fkey(common_name),confirmed:species!sightings_confirmed_species_id_fkey(common_name))`,
    )
    .order('created_at', { ascending: false })
    .limit(limit)
  return (data as unknown as ReportRow[]) ?? []
}

export default function Reports() {
  const { session } = useAuth()
  const [busyId, setBusyId] = useState<string | null>(null)
  const [filter, setFilter] = useState<'pendente' | 'resolvido' | 'ignorado' | 'todas'>('pendente')

  const {
    items,
    loading,
    reload: load,
    hasMore,
    loadMore,
  } = useLoadMore(fetchReports, 20, 'reports')

  async function resolve(id: string, status: 'resolvido' | 'ignorado') {
    if (!session) return
    setBusyId(id)
    await supabase
      .from('reports')
      .update({ status, resolved_by: session.user.id, resolved_at: new Date().toISOString() })
      .eq('id', id)
    setBusyId(null)
    load()
  }

  const filtered = filter === 'todas' ? items : items.filter((r) => r.status === filter)
  const pendingCount = items.filter((r) => r.status === 'pendente').length

  return (
    <div className="page">
      <div className="field" style={{ maxWidth: 220, marginBottom: '0.9rem' }}>
        <select
          className="input"
          value={filter}
          onChange={(e) => setFilter(e.target.value as typeof filter)}
        >
          <option value="pendente">Pendentes{pendingCount > 0 ? ` (${pendingCount})` : ''}</option>
          <option value="resolvido">Resolvidas</option>
          <option value="ignorado">Ignoradas</option>
          <option value="todas">Todas</option>
        </select>
      </div>
      {loading && <p className="center-note">Carregando…</p>}
      {!loading && filtered.length === 0 && (
        <p className="center-note">Nenhuma denúncia por aqui.</p>
      )}
      <div style={{ display: 'grid', gap: '0.8rem' }}>
        {filtered.map((r) => {
          const speciesName =
            r.sighting?.confirmed?.common_name ??
            r.sighting?.suggested?.common_name ??
            'Não identificada'
          return (
            <div className="card" key={r.id}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '0.6rem',
                  marginBottom: '0.4rem',
                }}
              >
                <strong className="text-base">{r.reporter?.full_name ?? 'Usuário removido'}</strong>
                <span className="hint">{new Date(r.created_at).toLocaleString('pt-BR')}</span>
              </div>
              <p style={{ margin: '0 0 0.5rem', fontSize: '0.9rem' }}>{r.reason}</p>
              <p className="hint mb-sm">
                Registro: {speciesName}
                {r.sighting?.municipio ? ` · ${r.sighting.municipio}` : ''}
                {r.sighting?.status
                  ? ` · ${STATUS_LABELS[r.sighting.status]}`
                  : ' · registro não existe mais'}
              </p>
              <div
                style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}
              >
                {r.sighting && (
                  <Link
                    to={`/registro/${r.sighting.id}`}
                    className="btn btn-outline btn-sm btn-auto rounded"
                  >
                    <ExternalLink size={13} /> Ver registro
                  </Link>
                )}
                {r.status === 'pendente' ? (
                  <>
                    <button
                      className="btn btn-primary btn-sm btn-auto rounded"
                      disabled={busyId === r.id}
                      onClick={() => resolve(r.id, 'resolvido')}
                    >
                      <Check size={14} /> Marcar resolvida
                    </button>
                    <button
                      className="btn btn-outline btn-sm btn-auto rounded"
                      disabled={busyId === r.id}
                      onClick={() => resolve(r.id, 'ignorado')}
                    >
                      <X size={14} /> Ignorar
                    </button>
                  </>
                ) : (
                  <span
                    className="status-tag"
                    style={{
                      background:
                        r.status === 'resolvido' ? 'var(--verde-seguro-bg)' : 'var(--cinza-linha)',
                      color:
                        r.status === 'resolvido' ? 'var(--verde-seguro)' : 'var(--cinza-medio)',
                    }}
                  >
                    {r.status === 'resolvido' ? 'Resolvida' : 'Ignorada'}
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>
      <LoadMoreButton visible={hasMore} loading={loading && items.length > 0} onClick={loadMore} />
    </div>
  )
}
