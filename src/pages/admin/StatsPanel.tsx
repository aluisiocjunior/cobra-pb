import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { supabase } from '../../lib/supabase'
import type { SightingStatus } from '../../lib/types'
import { STATUS_LABELS } from '../../lib/types'

export type AdminTab = 'aprovados' | 'especies' | 'usuarios'

interface StatsSighting {
  status: SightingStatus
  municipio: string | null
  confirmed_species_id: string | null
  observation_date: string | null
  created_at: string
}
interface QuickStats {
  total_sightings: number
  total_species: number
  total_users: number
  municipalities: number
}
const CHART_COLORS = ['#E5000F', '#1a6b2f', '#b45309', '#444444', '#888888', '#1a1a1a']
const STATUS_ORDER: SightingStatus[] = [
  'aguardando_revisao',
  'em_revisao',
  'correcao_solicitada',
  'revisao_especialista',
  'aprovado',
  'rejeitado',
]

export default function StatsPanel({ onNavigate }: { onNavigate: (tab: AdminTab) => void }) {
  const [sightings, setSightings] = useState<StatsSighting[]>([])
  const [speciesNames, setSpeciesNames] = useState<Record<string, string>>({})
  const [quick, setQuick] = useState<QuickStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const [sRes, spRes, statsRes] = await Promise.all([
        supabase
          .from('sightings')
          .select('status,municipio,confirmed_species_id,observation_date,created_at')
          .is('deleted_at', null),
        supabase.from('species').select('id,common_name'),
        supabase.from('stats').select('*').maybeSingle(),
      ])
      setSightings((sRes.data as StatsSighting[]) ?? [])
      setSpeciesNames(
        Object.fromEntries(
          ((spRes.data as { id: string; common_name: string }[]) ?? []).map((s) => [
            s.id,
            s.common_name,
          ]),
        ),
      )
      setQuick((statsRes.data as QuickStats) ?? null)
      setLoading(false)
    }
    load()
  }, [])

  if (loading) return <p className="center-note">Carregando…</p>
  if (sightings.length === 0)
    return (
      <div>
        {quick && <QuickStatsGrid quick={quick} onNavigate={onNavigate} />}
        <p className="center-note">
          Ainda não há registros para gerar estatísticas de avistamentos.
        </p>
      </div>
    )

  const byStatus = STATUS_ORDER.map((status) => ({
    status: STATUS_LABELS[status],
    count: sightings.filter((s) => s.status === status).length,
  })).filter((d) => d.count > 0)

  const approved = sightings.filter((s) => s.status === 'aprovado')
  const bySpeciesMap = new Map<string, number>()
  approved.forEach((s) => {
    if (s.confirmed_species_id) {
      const name = speciesNames[s.confirmed_species_id] ?? '—'
      bySpeciesMap.set(name, (bySpeciesMap.get(name) ?? 0) + 1)
    }
  })
  const bySpecies = [...bySpeciesMap.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8)

  const byMunicipioMap = new Map<string, number>()
  approved.forEach((s) => {
    if (s.municipio) byMunicipioMap.set(s.municipio, (byMunicipioMap.get(s.municipio) ?? 0) + 1)
  })
  const byMunicipio = [...byMunicipioMap.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8)

  const byMonthMap = new Map<string, number>()
  approved.forEach((s) => {
    const d = s.observation_date ?? s.created_at
    if (!d) return
    const key = d.slice(0, 7)
    byMonthMap.set(key, (byMonthMap.get(key) ?? 0) + 1)
  })
  const byMonth = [...byMonthMap.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, count]) => ({ month, count }))

  const venomousCount = approved.filter((s) => s.confirmed_species_id).length

  return (
    <div>
      {quick && <QuickStatsGrid quick={quick} onNavigate={onNavigate} />}

      <h3
        style={{
          fontSize: '0.85rem',
          color: 'var(--cinza-fraco)',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          marginBottom: '0.6rem',
        }}
      >
        Registros por status
      </h3>
      <div className="card" style={{ marginBottom: '1.2rem', padding: '1rem 0.5rem' }}>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={byStatus}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--cinza-linha)" />
            <XAxis
              dataKey="status"
              tick={{ fontSize: 10 }}
              interval={0}
              angle={-20}
              textAnchor="end"
              height={60}
            />
            <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
            <Tooltip />
            <Bar dataKey="count" fill="var(--vermelho)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {bySpecies.length > 0 && (
        <>
          <h3
            style={{
              fontSize: '0.85rem',
              color: 'var(--cinza-fraco)',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              marginBottom: '0.6rem',
            }}
          >
            Espécies mais registradas (aprovados)
          </h3>
          <div className="card" style={{ marginBottom: '1.2rem', padding: '1rem 0.5rem' }}>
            <ResponsiveContainer width="100%" height={Math.max(180, bySpecies.length * 36)}>
              <BarChart data={bySpecies} layout="vertical" margin={{ left: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--cinza-linha)" />
                <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11 }} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={140} />
                <Tooltip />
                <Bar dataKey="count" fill="var(--verde-seguro)" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {byMunicipio.length > 0 && (
        <>
          <h3
            style={{
              fontSize: '0.85rem',
              color: 'var(--cinza-fraco)',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              marginBottom: '0.6rem',
            }}
          >
            Municípios com mais registros
          </h3>
          <div className="card" style={{ marginBottom: '1.2rem', padding: '1rem 0.5rem' }}>
            <ResponsiveContainer width="100%" height={Math.max(180, byMunicipio.length * 36)}>
              <BarChart data={byMunicipio} layout="vertical" margin={{ left: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--cinza-linha)" />
                <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11 }} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={110} />
                <Tooltip />
                <Bar dataKey="count" fill="var(--amarelo-alerta)" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {byMonth.length > 1 && (
        <>
          <h3
            style={{
              fontSize: '0.85rem',
              color: 'var(--cinza-fraco)',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              marginBottom: '0.6rem',
            }}
          >
            Registros aprovados ao longo do tempo
          </h3>
          <div className="card" style={{ marginBottom: '1.2rem', padding: '1rem 0.5rem' }}>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={byMonth}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--cinza-linha)" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="var(--vermelho)"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      <h3
        style={{
          fontSize: '0.85rem',
          color: 'var(--cinza-fraco)',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          marginBottom: '0.6rem',
        }}
      >
        Identificação dos aprovados
      </h3>
      <div
        className="card"
        style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', padding: '1rem' }}
      >
        <ResponsiveContainer width={110} height={110}>
          <PieChart>
            <Pie
              data={[
                { name: 'Identificados', value: venomousCount },
                { name: 'Aguardando', value: approved.length - venomousCount },
              ]}
              dataKey="value"
              innerRadius={30}
              outerRadius={50}
            >
              {[0, 1].map((i) => (
                <Cell key={i} fill={CHART_COLORS[i]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div style={{ fontSize: '0.82rem' }}>
          <div
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.3rem' }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: CHART_COLORS[0],
                display: 'inline-block',
              }}
            />{' '}
            Espécie confirmada: <strong>{venomousCount}</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: CHART_COLORS[1],
                display: 'inline-block',
              }}
            />{' '}
            Aguardando identificação: <strong>{approved.length - venomousCount}</strong>
          </div>
        </div>
      </div>
    </div>
  )
}

function QuickStatsGrid({
  quick,
  onNavigate,
}: {
  quick: QuickStats
  onNavigate: (tab: AdminTab) => void
}) {
  return (
    <div
      className="stat-grid"
      style={{ margin: '0 0 1.4rem', gridTemplateColumns: 'repeat(2,1fr)' }}
    >
      <div
        className="stat-box"
        style={{ cursor: 'pointer' }}
        onClick={() => onNavigate('aprovados')}
      >
        <span className="n">{quick.total_sightings}</span>
        <span className="l">registros aprovados</span>
      </div>
      <div
        className="stat-box"
        style={{ cursor: 'pointer' }}
        onClick={() => onNavigate('especies')}
      >
        <span className="n">{quick.total_species}</span>
        <span className="l">espécies ativas</span>
      </div>
      <Link to="/mapa" className="stat-box" style={{ textDecoration: 'none', display: 'block' }}>
        <span className="n">{quick.municipalities}</span>
        <span className="l">municípios</span>
      </Link>
      <div
        className="stat-box"
        style={{ cursor: 'pointer' }}
        onClick={() => onNavigate('usuarios')}
      >
        <span className="n">{quick.total_users}</span>
        <span className="l">usuários ativos</span>
      </div>
    </div>
  )
}
