import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Check,
  X,
  MessageSquareWarning,
  Stethoscope,
  ShieldCheck,
  Users,
  MapPin,
  Clock,
  User as UserIcon,
  Paperclip,
  ExternalLink,
  BarChart3,
  Pencil,
  Trash2,
  RotateCcw,
  Upload,
  FileText,
  Flag,
} from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/useAuth'
import type { Species, SightingStatus, Role, Report } from '../lib/types'
import {
  STATUS_LABELS,
  ANIMAL_CONDITION_LABELS,
  BEHAVIOR_LABELS,
  type AnimalCondition,
  type Behavior,
} from '../lib/types'
import SpeciesStamp from '../components/SpeciesStamp'
import SpeciesManagement from './SpeciesManagement'
const StatsPanel = lazy(() => import('./admin/StatsPanel'))

const PND: SightingStatus[] = [
  'aguardando_revisao',
  'em_revisao',
  'correcao_solicitada',
  'revisao_especialista',
]

interface SightingPhotoRow {
  id: string
  url: string
  media_type: 'foto' | 'video' | 'anexo'
  is_primary: boolean
  order_index: number
}
interface Item {
  id: string
  status: SightingStatus
  municipio: string | null
  localidade: string | null
  local_especifico: string | null
  latitude: number | null
  longitude: number | null
  gps_accuracy_m: number | null
  observation_date: string | null
  observation_time: string | null
  animal_condition: AnimalCondition | null
  behavior: Behavior | null
  notes: string | null
  reported_name: string | null
  dont_know_species: boolean
  confirmed_species_id: string | null
  suggested_species_id: string | null
  suggested: { common_name: string; scientific_name: string; venomous: boolean } | null
  confirmed: { common_name: string; scientific_name: string; venomous: boolean } | null
  author: { full_name: string; phone: string | null } | null
  sighting_photos: SightingPhotoRow[]
}

function SightingCard({ it, footer }: { it: Item; footer: React.ReactNode }) {
  const venomousDisplay = it.confirmed?.venomous ?? it.suggested?.venomous ?? null
  const identificationConfirmed = !!it.confirmed_species_id
  const photos = [...(it.sighting_photos ?? [])].sort(
    (a, b) => (b.is_primary ? 1 : 0) - (a.is_primary ? 1 : 0) || a.order_index - b.order_index,
  )
  const localParts = [it.localidade, it.local_especifico].filter(Boolean).join(' · ')
  const mapsUrl =
    it.latitude != null && it.longitude != null
      ? `https://www.google.com/maps?q=${it.latitude},${it.longitude}`
      : null
  return (
    <div className="card">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '0.5rem',
          gap: '0.6rem',
        }}
      >
        <strong style={{ fontSize: '0.95rem' }}>
          {it.dont_know_species
            ? it.reported_name || 'Não identificada'
            : it.suggested?.common_name}
        </strong>
        <span
          className="status-tag"
          style={{ background: 'var(--amarelo-bg)', color: 'var(--amarelo-alerta)', flexShrink: 0 }}
        >
          {STATUS_LABELS[it.status]}
        </span>
      </div>

      <div style={{ marginBottom: '0.7rem' }}>
        <SpeciesStamp venomous={venomousDisplay} confirmed={identificationConfirmed} />
      </div>

      <div style={{ fontSize: '0.82rem', marginBottom: '0.6rem' }}>
        <div>
          <span style={{ color: 'var(--cinza-fraco)' }}>Espécie sugerida: </span>
          <strong>
            {it.dont_know_species
              ? 'não informada'
              : `${it.suggested?.common_name ?? '—'} (${it.suggested?.scientific_name ?? '—'})`}
          </strong>
        </div>
        {it.confirmed && (
          <div>
            <span style={{ color: 'var(--cinza-fraco)' }}>Espécie confirmada: </span>
            <strong style={{ color: 'var(--verde-seguro)' }}>
              {it.confirmed.common_name} ({it.confirmed.scientific_name})
            </strong>
          </div>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          fontSize: '0.82rem',
          marginBottom: '0.3rem',
        }}
      >
        <UserIcon size={13} color="var(--cinza-fraco)" />
        <span>
          <strong>{it.author?.full_name ?? '—'}</strong>
          {it.author?.phone && ` · ${it.author.phone}`}
        </span>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          fontSize: '0.82rem',
          marginBottom: '0.3rem',
        }}
      >
        <Clock size={13} color="var(--cinza-fraco)" />
        <span>
          {it.observation_date ? new Date(it.observation_date).toLocaleDateString('pt-BR') : '—'}
          {it.observation_time && ` às ${it.observation_time.slice(0, 5)}`}
        </span>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.4rem',
          fontSize: '0.82rem',
          marginBottom: '0.5rem',
        }}
      >
        <MapPin size={13} color="var(--cinza-fraco)" style={{ marginTop: 2, flexShrink: 0 }} />
        <span>
          {it.municipio ?? '—'}
          {localParts && ` · ${localParts}`}
          {it.latitude != null && it.longitude != null && (
            <>
              <br />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--cinza-fraco)',
                }}
              >
                {it.latitude.toFixed(5)}, {it.longitude.toFixed(5)}
                {it.gps_accuracy_m ? ` · ±${Math.round(it.gps_accuracy_m)}m` : ''}
              </span>
              {mapsUrl && (
                <>
                  {' '}
                  ·{' '}
                  <a href={mapsUrl} target="_blank" rel="noreferrer" style={{ fontWeight: 600 }}>
                    Ver no mapa <ExternalLink size={10} style={{ verticalAlign: '-1px' }} />
                  </a>
                </>
              )}
            </>
          )}
        </span>
      </div>
      {(it.animal_condition || it.behavior) && (
        <div style={{ fontSize: '0.82rem', color: 'var(--cinza-fraco)', marginBottom: '0.5rem' }}>
          {it.animal_condition && (
            <>
              Condição:{' '}
              <strong style={{ color: 'var(--cinza-medio)' }}>
                {ANIMAL_CONDITION_LABELS[it.animal_condition]}
              </strong>
            </>
          )}
          {it.animal_condition && it.behavior && ' · '}
          {it.behavior && (
            <>
              Comportamento:{' '}
              <strong style={{ color: 'var(--cinza-medio)' }}>
                {BEHAVIOR_LABELS[it.behavior]}
              </strong>
            </>
          )}
        </div>
      )}

      {photos.length > 0 && (
        <div style={{ marginBottom: '0.6rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              fontSize: '0.78rem',
              color: 'var(--cinza-fraco)',
              marginBottom: '0.4rem',
            }}
          >
            <Paperclip size={12} /> {photos.length} anexo(s)
          </div>
          <div style={{ display: 'flex', gap: '0.4rem', overflowX: 'auto' }}>
            {photos.map((p) => (
              <a href={p.url} target="_blank" rel="noreferrer" key={p.id} style={{ flexShrink: 0 }}>
                {p.media_type === 'video' ? (
                  <video
                    src={p.url}
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 8,
                      objectFit: 'cover',
                      background: 'var(--fundo)',
                    }}
                  />
                ) : (
                  <img
                    src={p.url}
                    alt=""
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 8,
                      objectFit: 'cover',
                      background: 'var(--fundo)',
                    }}
                  />
                )}
              </a>
            ))}
          </div>
        </div>
      )}

      {it.notes && <p style={{ fontSize: '0.85rem', margin: '0 0 0.6rem' }}>{it.notes}</p>}
      <Link
        to={`/registro/${it.id}`}
        style={{ fontSize: '0.78rem', fontWeight: 700, display: 'block', marginBottom: '0.7rem' }}
      >
        Ver registro completo →
      </Link>

      {footer}
    </div>
  )
}

function Approvals() {
  const { session, isAdmin } = useAuth()
  const [items, setItems] = useState<Item[]>([])
  const [species, setSpecies] = useState<Species[]>([])
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [cc, setCc] = useState<Record<string, string>>({})

  async function load() {
    setLoading(true)
    const { data } = await supabase
      .from('sightings')
      .select(
        `
      id,status,municipio,localidade,local_especifico,latitude,longitude,gps_accuracy_m,
      observation_date,observation_time,animal_condition,behavior,
      notes,reported_name,dont_know_species,confirmed_species_id,suggested_species_id,
      suggested:species!sightings_species_id_fkey(common_name,scientific_name,venomous),
      confirmed:species!sightings_confirmed_species_id_fkey(common_name,scientific_name,venomous),
      author:profiles!sightings_user_id_fkey(full_name,phone),
      sighting_photos(id,url,media_type,is_primary,order_index)
    `,
      )
      .in('status', PND)
      .is('deleted_at', null)
      .order('created_at', { ascending: true })
    setItems((data as unknown as Item[]) ?? [])
    setLoading(false)
  }
  useEffect(() => {
    load()
    supabase
      .from('species')
      .select('*')
      .eq('active', true)
      .order('common_name')
      .then(({ data }) => setSpecies((data as Species[]) ?? []))
  }, [])

  async function del(id: string) {
    if (!session) return
    if (
      !window.confirm(
        'Remover este registro? Ele deixa de aparecer em todas as listagens (perfil do autor, moderação, mapa e catálogo), mas fica preservado no banco.',
      )
    )
      return
    setBusyId(id)
    await supabase.from('sightings').update({ deleted_at: new Date().toISOString() }).eq('id', id)
    await supabase
      .from('moderation_actions')
      .insert({ sighting_id: id, actor_id: session.user.id, action: 'removido' })
    setItems((p) => p.filter((i) => i.id !== id))
    setBusyId(null)
  }

  async function act(id: string, status: SightingStatus, action: string, message?: string) {
    if (!session) return
    setBusyId(id)
    const payload: Record<string, unknown> = {
      status,
      reviewed_by: session.user.id,
      review_note: message ?? null,
    }
    // Se uma espécie foi selecionada no combo, confirma a identificação junto com a aprovação —
    // evita registros aprovados que ficam presos em "aguardando identificação" por esquecimento.
    if (status === 'aprovado' && cc[id]) {
      payload.confirmed_species_id = cc[id]
      payload.identified_by = session.user.id
    }
    await supabase.from('sightings').update(payload).eq('id', id)
    await supabase
      .from('moderation_actions')
      .insert({ sighting_id: id, actor_id: session.user.id, action, message: message ?? null })
    if (status === 'aprovado') {
      supabase.functions
        .invoke('send-sighting-notification', { body: { sighting_id: id } })
        .catch(() => {})
    }
    setItems((p) => p.filter((i) => i.id !== id))
    setBusyId(null)
  }
  async function reqCorr(id: string) {
    const msg = window.prompt('O que precisa ser corrigido?')
    if (!msg) return
    await act(id, 'correcao_solicitada', 'correcao_solicitada', msg)
  }
  async function confSp(id: string) {
    const spId = cc[id]
    if (!spId || !session) return
    setBusyId(id)
    await supabase
      .from('sightings')
      .update({ confirmed_species_id: spId, identified_by: session.user.id })
      .eq('id', id)
    await supabase
      .from('moderation_actions')
      .insert({ sighting_id: id, actor_id: session.user.id, action: 'identificacao_confirmada' })
    setBusyId(null)
    load()
  }

  return (
    <div className="page">
      {loading && <p className="center-note">Carregando…</p>}
      {!loading && items.length === 0 && (
        <p className="center-note">Nenhum registro pendente. 🎉</p>
      )}
      <div style={{ display: 'grid', gap: '0.9rem' }}>
        {items.map((it) => (
          <SightingCard
            key={it.id}
            it={it}
            footer={
              <>
                {isAdmin && (
                  <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.4rem' }}>
                    <select
                      className="input"
                      style={{ flex: 1, fontSize: '0.82rem', padding: '0.5rem 0.6rem' }}
                      value={cc[it.id] ?? ''}
                      onChange={(e) => setCc((c) => ({ ...c, [it.id]: e.target.value }))}
                    >
                      <option value="">Confirmar espécie oficial…</option>
                      {species.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.common_name} ({s.venomous ? 'peçonhenta' : 'não peçonhenta'})
                        </option>
                      ))}
                    </select>
                    <button
                      className="btn btn-secondary btn-sm btn-auto"
                      style={{ borderRadius: '8px' }}
                      disabled={!cc[it.id] || busyId === it.id}
                      onClick={() => confSp(it.id)}
                    >
                      Confirmar
                    </button>
                  </div>
                )}
                {isAdmin && cc[it.id] && (
                  <p className="hint" style={{ marginBottom: '0.5rem' }}>
                    Ao clicar em Aprovar, essa espécie também será confirmada automaticamente.
                  </p>
                )}
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <button
                    className="btn btn-primary btn-sm btn-auto"
                    style={{ borderRadius: '8px' }}
                    disabled={busyId === it.id}
                    onClick={() => act(it.id, 'aprovado', 'aprovado')}
                  >
                    <Check size={14} /> Aprovar
                  </button>
                  <button
                    className="btn btn-outline btn-sm btn-auto"
                    style={{ borderRadius: '8px' }}
                    disabled={busyId === it.id}
                    onClick={() => reqCorr(it.id)}
                  >
                    <MessageSquareWarning size={14} /> Correção
                  </button>
                  <button
                    className="btn btn-outline btn-sm btn-auto"
                    style={{ borderRadius: '8px' }}
                    disabled={busyId === it.id}
                    onClick={() => act(it.id, 'revisao_especialista', 'revisao_especialista')}
                  >
                    <Stethoscope size={14} /> Especialista
                  </button>
                  <button
                    className="btn btn-danger btn-sm btn-auto"
                    style={{ borderRadius: '8px' }}
                    disabled={busyId === it.id}
                    onClick={() => act(it.id, 'rejeitado', 'rejeitado')}
                  >
                    <X size={14} /> Rejeitar
                  </button>
                </div>
                {isAdmin && (
                  <div
                    style={{
                      display: 'flex',
                      gap: '0.4rem',
                      flexWrap: 'wrap',
                      marginTop: '0.4rem',
                      paddingTop: '0.4rem',
                      borderTop: '1px solid var(--cinza-linha)',
                    }}
                  >
                    <Link
                      to={`/registrar/${it.id}`}
                      className="btn btn-outline btn-sm btn-auto"
                      style={{ borderRadius: '8px' }}
                    >
                      <Pencil size={14} /> Editar
                    </Link>
                    <button
                      className="btn btn-danger btn-sm btn-auto"
                      style={{ borderRadius: '8px' }}
                      disabled={busyId === it.id}
                      onClick={() => del(it.id)}
                    >
                      <Trash2 size={14} /> Remover
                    </button>
                  </div>
                )}
              </>
            }
          />
        ))}
      </div>
    </div>
  )
}

function Approved() {
  const { session, isAdmin } = useAuth()
  const [items, setItems] = useState<Item[]>([])
  const [species, setSpecies] = useState<Species[]>([])
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [cc, setCc] = useState<Record<string, string>>({})

  async function load() {
    setLoading(true)
    const { data } = await supabase
      .from('sightings')
      .select(
        `
      id,status,municipio,localidade,local_especifico,latitude,longitude,gps_accuracy_m,
      observation_date,observation_time,animal_condition,behavior,
      notes,reported_name,dont_know_species,confirmed_species_id,suggested_species_id,
      suggested:species!sightings_species_id_fkey(common_name,scientific_name,venomous),
      confirmed:species!sightings_confirmed_species_id_fkey(common_name,scientific_name,venomous),
      author:profiles!sightings_user_id_fkey(full_name,phone),
      sighting_photos(id,url,media_type,is_primary,order_index)
    `,
      )
      .eq('status', 'aprovado')
      .is('deleted_at', null)
      .order('created_at', { ascending: false })
    setItems((data as unknown as Item[]) ?? [])
    setLoading(false)
  }
  useEffect(() => {
    load()
    supabase
      .from('species')
      .select('*')
      .eq('active', true)
      .order('common_name')
      .then(({ data }) => setSpecies((data as Species[]) ?? []))
  }, [])

  async function confSp(id: string) {
    const spId = cc[id]
    if (!spId || !session) return
    setBusyId(id)
    await supabase
      .from('sightings')
      .update({ confirmed_species_id: spId, identified_by: session.user.id })
      .eq('id', id)
    await supabase
      .from('moderation_actions')
      .insert({ sighting_id: id, actor_id: session.user.id, action: 'identificacao_confirmada' })
    setBusyId(null)
    load()
  }
  async function del(id: string) {
    if (!session) return
    if (
      !window.confirm(
        'Remover este registro? Ele deixa de aparecer em todas as listagens (perfil do autor, moderação, mapa e catálogo), mas fica preservado no banco.',
      )
    )
      return
    setBusyId(id)
    await supabase.from('sightings').update({ deleted_at: new Date().toISOString() }).eq('id', id)
    await supabase
      .from('moderation_actions')
      .insert({ sighting_id: id, actor_id: session.user.id, action: 'removido' })
    setItems((p) => p.filter((i) => i.id !== id))
    setBusyId(null)
  }

  return (
    <div className="page">
      {loading && <p className="center-note">Carregando…</p>}
      {!loading && items.length === 0 && (
        <p className="center-note">Nenhum registro aprovado ainda.</p>
      )}
      <div style={{ display: 'grid', gap: '0.9rem' }}>
        {items.map((it) => (
          <SightingCard
            key={it.id}
            it={it}
            footer={
              isAdmin ? (
                <div>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <select
                      className="input"
                      style={{ flex: 1, fontSize: '0.82rem', padding: '0.5rem 0.6rem' }}
                      value={cc[it.id] ?? it.confirmed_species_id ?? ''}
                      onChange={(e) => setCc((c) => ({ ...c, [it.id]: e.target.value }))}
                    >
                      <option value="">
                        {it.confirmed_species_id
                          ? 'Alterar espécie confirmada…'
                          : 'Confirmar espécie oficial…'}
                      </option>
                      {species.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.common_name} ({s.venomous ? 'peçonhenta' : 'não peçonhenta'})
                        </option>
                      ))}
                    </select>
                    <button
                      className="btn btn-secondary btn-sm btn-auto"
                      style={{ borderRadius: '8px' }}
                      disabled={
                        !cc[it.id] || cc[it.id] === it.confirmed_species_id || busyId === it.id
                      }
                      onClick={() => confSp(it.id)}
                    >
                      Salvar
                    </button>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '0.4rem',
                      flexWrap: 'wrap',
                      marginTop: '0.5rem',
                      paddingTop: '0.4rem',
                      borderTop: '1px solid var(--cinza-linha)',
                    }}
                  >
                    <Link
                      to={`/registrar/${it.id}`}
                      className="btn btn-outline btn-sm btn-auto"
                      style={{ borderRadius: '8px' }}
                    >
                      <Pencil size={14} /> Editar
                    </Link>
                    <button
                      className="btn btn-danger btn-sm btn-auto"
                      style={{ borderRadius: '8px' }}
                      disabled={busyId === it.id}
                      onClick={() => del(it.id)}
                    >
                      <Trash2 size={14} /> Remover
                    </button>
                  </div>
                </div>
              ) : null
            }
          />
        ))}
      </div>
    </div>
  )
}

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

function Reports() {
  const { session } = useAuth()
  const [items, setItems] = useState<ReportRow[]>([])
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [filter, setFilter] = useState<'pendente' | 'resolvido' | 'ignorado' | 'todas'>('pendente')

  async function load() {
    setLoading(true)
    const { data } = await supabase
      .from('reports')
      .select(
        `
      id,sighting_id,reporter_id,reason,status,resolved_by,resolved_at,created_at,
      reporter:profiles!reports_reporter_id_fkey(full_name),
      sighting:sightings!reports_sighting_id_fkey(id,municipio,status,suggested:species!sightings_species_id_fkey(common_name),confirmed:species!sightings_confirmed_species_id_fkey(common_name))
    `,
      )
      .order('created_at', { ascending: false })
    setItems((data as unknown as ReportRow[]) ?? [])
    setLoading(false)
  }
  useEffect(() => {
    load()
  }, [])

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
                <strong style={{ fontSize: '0.9rem' }}>
                  {r.reporter?.full_name ?? 'Usuário removido'}
                </strong>
                <span className="hint">{new Date(r.created_at).toLocaleString('pt-BR')}</span>
              </div>
              <p style={{ margin: '0 0 0.5rem', fontSize: '0.9rem' }}>{r.reason}</p>
              <p className="hint" style={{ marginBottom: '0.6rem' }}>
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
                    className="btn btn-outline btn-sm btn-auto"
                    style={{ borderRadius: '8px' }}
                  >
                    <ExternalLink size={13} /> Ver registro
                  </Link>
                )}
                {r.status === 'pendente' ? (
                  <>
                    <button
                      className="btn btn-primary btn-sm btn-auto"
                      style={{ borderRadius: '8px' }}
                      disabled={busyId === r.id}
                      onClick={() => resolve(r.id, 'resolvido')}
                    >
                      <Check size={14} /> Marcar resolvida
                    </button>
                    <button
                      className="btn btn-outline btn-sm btn-auto"
                      style={{ borderRadius: '8px' }}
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
    </div>
  )
}

const CONTENT_PAGES: { key: string; label: string }[] = [
  { key: 'o_que_fazer', label: 'O que fazer ao ver uma cobra?' },
  { key: 'primeiros_socorros', label: 'Primeiros socorros' },
]

function ContentEditor({ pageKey, label }: { pageKey: string; label: string }) {
  const { session } = useAuth()
  const [value, setValue] = useState('')
  const [updatedAt, setUpdatedAt] = useState<string | null>(null)
  const [updatedByName, setUpdatedByName] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const load = useCallback(async () => {
    setLoading(true)
    const { data } = await supabase
      .from('page_content')
      .select('content,updated_at,updater:profiles!page_content_updated_by_fkey(full_name)')
      .eq('key', pageKey)
      .maybeSingle()
    const row = data as unknown as {
      content: string
      updated_at: string
      updater: { full_name: string } | null
    } | null
    setValue(row?.content ?? '')
    setUpdatedAt(row?.updated_at ?? null)
    setUpdatedByName(row?.updater?.full_name ?? null)
    setLoading(false)
  }, [pageKey])
  useEffect(() => {
    load()
  }, [load])

  async function save() {
    if (!session) return
    setSaving(true)
    setSaved(false)
    await supabase.from('page_content').upsert({
      key: pageKey,
      content: value,
      updated_by: session.user.id,
      updated_at: new Date().toISOString(),
    })
    setSaving(false)
    setSaved(true)
    load()
  }

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      setValue(String(reader.result ?? ''))
      setSaved(false)
    }
    reader.readAsText(file, 'utf-8')
    e.target.value = ''
  }

  return (
    <div className="card" style={{ marginBottom: '1.2rem' }}>
      <strong style={{ fontSize: '0.95rem', display: 'block', marginBottom: '0.3rem' }}>
        {label}
      </strong>
      {updatedAt && (
        <p className="hint" style={{ marginBottom: '0.6rem' }}>
          Última atualização: {new Date(updatedAt).toLocaleString('pt-BR')}
          {updatedByName && ` por ${updatedByName}`}
        </p>
      )}
      {loading ? (
        <p className="center-note">Carregando…</p>
      ) : (
        <>
          <textarea
            className="input"
            style={{
              minHeight: 220,
              fontFamily: 'inherit',
              lineHeight: 1.5,
              resize: 'vertical',
              width: '100%',
            }}
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
              setSaved(false)
            }}
          />
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.6rem' }}>
            <button
              className="btn btn-primary btn-sm btn-auto"
              style={{ borderRadius: '8px' }}
              disabled={saving}
              onClick={save}
            >
              {saving ? 'Salvando…' : 'Salvar'}
            </button>
            <button
              className="btn btn-outline btn-sm btn-auto"
              style={{ borderRadius: '8px' }}
              onClick={() => fileRef.current?.click()}
            >
              <Upload size={14} /> Carregar de arquivo (.txt)
            </button>
            <input
              ref={fileRef}
              type="file"
              accept=".txt,text/plain"
              style={{ display: 'none' }}
              onChange={onFile}
            />
          </div>
          {saved && (
            <p className="hint" style={{ color: 'var(--verde-seguro)', marginTop: '0.4rem' }}>
              Salvo. A página pública já reflete o novo texto.
            </p>
          )}
        </>
      )}
    </div>
  )
}

function ContentManagement() {
  return (
    <div>
      <p className="hint" style={{ marginBottom: '1rem' }}>
        <FileText size={13} style={{ verticalAlign: '-2px', marginRight: '0.3rem' }} />
        Texto simples (sem formatação/HTML) — use linhas em branco para separar parágrafos. O botão
        "LIGAR PARA O SAMU — 192" continua fixo, fora deste texto.
      </p>
      {CONTENT_PAGES.map((p) => (
        <ContentEditor key={p.key} pageKey={p.key} label={p.label} />
      ))}
    </div>
  )
}

interface UserRow {
  id: string
  full_name: string
  city: string | null
  role: Role
  active: boolean
  created_at: string
}
const ROLE_LABELS: Record<Role, string> = {
  usuario: 'Usuário',
  moderador: 'Moderador',
  admin: 'Administrador',
}

function Trash() {
  const { session } = useAuth()
  const [items, setItems] = useState<Item[]>([])
  const [removedBy, setRemovedBy] = useState<Record<string, { name: string; at: string }>>({})
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState<string | null>(null)

  async function load() {
    setLoading(true)
    const { data } = await supabase
      .from('sightings')
      .select(
        `
      id,status,municipio,localidade,local_especifico,latitude,longitude,gps_accuracy_m,
      observation_date,observation_time,animal_condition,behavior,
      notes,reported_name,dont_know_species,confirmed_species_id,suggested_species_id,
      suggested:species!sightings_species_id_fkey(common_name,scientific_name,venomous),
      confirmed:species!sightings_confirmed_species_id_fkey(common_name,scientific_name,venomous),
      author:profiles!sightings_user_id_fkey(full_name,phone),
      sighting_photos(id,url,media_type,is_primary,order_index)
    `,
      )
      .not('deleted_at', 'is', null)
      .order('deleted_at', { ascending: false })
    const list = (data as unknown as Item[]) ?? []
    setItems(list)
    if (list.length > 0) {
      const { data: acts } = await supabase
        .from('moderation_actions')
        .select('sighting_id,created_at,actor:profiles!moderation_actions_actor_id_fkey(full_name)')
        .eq('action', 'removido')
        .in(
          'sighting_id',
          list.map((i) => i.id),
        )
        .order('created_at', { ascending: false })
      const map: Record<string, { name: string; at: string }> = {}
      ;(
        (acts as unknown as {
          sighting_id: string
          created_at: string
          actor: { full_name: string } | null
        }[]) ?? []
      ).forEach((a) => {
        if (!map[a.sighting_id])
          map[a.sighting_id] = { name: a.actor?.full_name ?? '—', at: a.created_at }
      })
      setRemovedBy(map)
    } else setRemovedBy({})
    setLoading(false)
  }
  useEffect(() => {
    load()
  }, [])

  async function restore(id: string) {
    if (!session) return
    setBusyId(id)
    await supabase.from('sightings').update({ deleted_at: null }).eq('id', id)
    await supabase
      .from('moderation_actions')
      .insert({ sighting_id: id, actor_id: session.user.id, action: 'restaurado' })
    setItems((p) => p.filter((i) => i.id !== id))
    setBusyId(null)
  }

  return (
    <div className="page">
      <p className="hint" style={{ marginBottom: '0.8rem' }}>
        Registros removidos ficam preservados no banco e somem de todas as listagens públicas.
        Restaurar devolve o registro exatamente ao status em que estava antes de ser removido.
      </p>
      {loading && <p className="center-note">Carregando…</p>}
      {!loading && items.length === 0 && <p className="center-note">Nenhum registro removido.</p>}
      <div style={{ display: 'grid', gap: '0.9rem' }}>
        {items.map((it) => (
          <SightingCard
            key={it.id}
            it={it}
            footer={
              <>
                {removedBy[it.id] && (
                  <p className="hint" style={{ marginBottom: '0.6rem' }}>
                    Removido por <strong>{removedBy[it.id].name}</strong> em{' '}
                    {new Date(removedBy[it.id].at).toLocaleString('pt-BR')}
                  </p>
                )}
                <button
                  className="btn btn-secondary btn-sm btn-auto"
                  style={{ borderRadius: '8px' }}
                  disabled={busyId === it.id}
                  onClick={() => restore(it.id)}
                >
                  <RotateCcw size={14} /> Restaurar
                </button>
              </>
            }
          />
        ))}
      </div>
    </div>
  )
}

function UserManagement() {
  const [users, setUsers] = useState<UserRow[]>([])
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState<string | null>(null)

  async function load() {
    setLoading(true)
    const { data } = await supabase
      .from('profiles')
      .select('id,full_name,city,role,active,created_at')
      .order('created_at', { ascending: false })
    setUsers((data as UserRow[]) ?? [])
    setLoading(false)
  }
  useEffect(() => {
    load()
  }, [])

  async function changeRole(id: string, role: Role) {
    setBusyId(id)
    await supabase.from('profiles').update({ role }).eq('id', id)
    setBusyId(null)
    load()
  }
  async function toggleActive(u: UserRow) {
    setBusyId(u.id)
    await supabase.from('profiles').update({ active: !u.active }).eq('id', u.id)
    setBusyId(null)
    load()
  }

  return (
    <div>
      {loading && <p className="center-note">Carregando…</p>}
      {!loading && users.length === 0 && <p className="center-note">Nenhum usuário cadastrado.</p>}
      <div style={{ display: 'grid', gap: '0.6rem' }}>
        {users.map((u) => (
          <div className="card" key={u.id} style={{ opacity: u.active ? 1 : 0.55 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '0.5rem',
              }}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                  {u.full_name}
                  {!u.active && ' (inativo)'}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--cinza-fraco)' }}>
                  {u.city ?? '—'} · desde {new Date(u.created_at).toLocaleDateString('pt-BR')}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              <select
                className="input"
                style={{ flex: 1, fontSize: '0.82rem', padding: '0.5rem 0.6rem' }}
                value={u.role}
                disabled={busyId === u.id}
                onChange={(e) => changeRole(u.id, e.target.value as Role)}
              >
                {(Object.keys(ROLE_LABELS) as Role[]).map((r) => (
                  <option key={r} value={r}>
                    {ROLE_LABELS[r]}
                  </option>
                ))}
              </select>
              <button
                className="btn btn-outline btn-sm btn-auto"
                style={{ borderRadius: '8px' }}
                disabled={busyId === u.id}
                onClick={() => toggleActive(u)}
              >
                {u.active ? 'Desativar' : 'Ativar'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Admin() {
  const { isModeratorOrAdmin, isAdmin } = useAuth()
  const [tab, setTab] = useState<
    | 'aprovacoes'
    | 'aprovados'
    | 'removidos'
    | 'denuncias'
    | 'estatisticas'
    | 'especies'
    | 'conteudo'
    | 'usuarios'
  >('aprovacoes')
  const [pendingReports, setPendingReports] = useState(0)
  useEffect(() => {
    if (!isAdmin) return
    supabase
      .from('reports')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'pendente')
      .then(({ count }) => setPendingReports(count ?? 0))
  }, [isAdmin, tab])

  if (!isModeratorOrAdmin)
    return <p className="center-note">Esta área é restrita a moderadores e administradores.</p>

  return (
    <div>
      <div className="page-header" style={{ paddingBottom: '0.8rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <ShieldCheck size={22} color="var(--vermelho)" />
          <h1 style={{ margin: 0 }}>Administração</h1>
        </div>
      </div>
      <div className="tab-row">
        <button
          className={tab === 'aprovacoes' ? 'active' : ''}
          onClick={() => setTab('aprovacoes')}
        >
          Aprovações
        </button>
        <button className={tab === 'aprovados' ? 'active' : ''} onClick={() => setTab('aprovados')}>
          Aprovados
        </button>
        {isAdmin && (
          <button
            className={tab === 'removidos' ? 'active' : ''}
            onClick={() => setTab('removidos')}
          >
            <Trash2 size={13} style={{ verticalAlign: '-2px', marginRight: '0.25rem' }} />
            Removidos
          </button>
        )}
        {isAdmin && (
          <button
            className={tab === 'denuncias' ? 'active' : ''}
            onClick={() => setTab('denuncias')}
          >
            <Flag size={13} style={{ verticalAlign: '-2px', marginRight: '0.25rem' }} />
            Denúncias{pendingReports > 0 ? ` (${pendingReports})` : ''}
          </button>
        )}
        {isAdmin && (
          <button
            className={tab === 'estatisticas' ? 'active' : ''}
            onClick={() => setTab('estatisticas')}
          >
            <BarChart3 size={13} style={{ verticalAlign: '-2px', marginRight: '0.25rem' }} />
            Estatísticas
          </button>
        )}
        {isAdmin && (
          <button className={tab === 'especies' ? 'active' : ''} onClick={() => setTab('especies')}>
            Espécies
          </button>
        )}
        {isAdmin && (
          <button className={tab === 'conteudo' ? 'active' : ''} onClick={() => setTab('conteudo')}>
            <FileText size={13} style={{ verticalAlign: '-2px', marginRight: '0.25rem' }} />
            Conteúdo
          </button>
        )}
        {isAdmin && (
          <button className={tab === 'usuarios' ? 'active' : ''} onClick={() => setTab('usuarios')}>
            <Users size={13} style={{ verticalAlign: '-2px', marginRight: '0.25rem' }} />
            Usuários
          </button>
        )}
      </div>
      <div className="page">
        {tab === 'aprovacoes' && <Approvals />}
        {tab === 'aprovados' && <Approved />}
        {tab === 'removidos' && isAdmin && <Trash />}
        {tab === 'denuncias' && isAdmin && <Reports />}
        {tab === 'estatisticas' && isAdmin && (
          <Suspense fallback={<p className="center-note">Carregando…</p>}>
            <StatsPanel onNavigate={setTab} />
          </Suspense>
        )}
        {tab === 'especies' && isAdmin && <SpeciesManagement />}
        {tab === 'conteudo' && isAdmin && <ContentManagement />}
        {tab === 'usuarios' && isAdmin && <UserManagement />}
      </div>
    </div>
  )
}
