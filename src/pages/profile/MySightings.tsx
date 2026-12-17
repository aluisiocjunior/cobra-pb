import { Link } from 'react-router-dom'
import { Eye, Pencil, Trash2 } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useFetch } from '../../lib/useFetch'
import { useAuth } from '../../context/useAuth'
import { ListSkeleton } from '../../components/Skeletons'
import { EDITABLE_STATUSES } from '../../lib/options'
import { STATUS_LABELS, type SightingStatus } from '../../lib/types'

interface MySighting {
  id: string
  status: SightingStatus
  municipio: string | null
  observation_date: string | null
  created_at: string
  suggested: { common_name: string } | null
  confirmed: { common_name: string } | null
  photo: string | null
}

interface MediaRow {
  url: string
  is_primary: boolean
  order_index: number
}

async function fetchMySightings(userId: string): Promise<MySighting[]> {
  const { data } = await supabase
    .from('sightings')
    .select(
      'id,status,municipio,observation_date,created_at,suggested:species!sightings_species_id_fkey(common_name),confirmed:species!sightings_confirmed_species_id_fkey(common_name),sighting_photos(url,is_primary,order_index)',
    )
    .eq('user_id', userId)
    .is('deleted_at', null)
    .order('created_at', { ascending: false })
  const rows =
    (data as unknown as (Omit<MySighting, 'photo'> & { sighting_photos: MediaRow[] })[]) ?? []
  return rows.map(({ sighting_photos, ...row }) => {
    const [main] = [...(sighting_photos ?? [])].sort(
      (a, b) => Number(b.is_primary) - Number(a.is_primary) || a.order_index - b.order_index,
    )
    return { ...row, photo: main?.url ?? null }
  })
}

/** Aba "Registros": avistamentos do próprio usuário, com ações de ver, editar e excluir. */
export default function MySightings() {
  const { session } = useAuth()
  const userId = session?.user.id ?? ''
  const { data, loading, setData } = useFetch(() => fetchMySightings(userId), userId)
  const sightings = data ?? []

  async function remove(id: string) {
    if (!window.confirm('Excluir este registro?')) return
    await supabase.from('sightings').delete().eq('id', id)
    setData((list) => (list ?? []).filter((s) => s.id !== id))
  }

  return (
    <div className="sighting-rows">
      {loading && <ListSkeleton />}
      {!loading && sightings.length === 0 && (
        <p className="center-note">Nenhum avistamento registrado.</p>
      )}
      {sightings.map((s) => (
        <div key={s.id} className="sighting-row">
          <div className="list-row">
            <div className="thumb">{s.photo && <img src={s.photo} alt="" />}</div>
            <div className="fill">
              <div className="row-title">
                {s.confirmed?.common_name ?? s.suggested?.common_name ?? 'Espécie não identificada'}
              </div>
              <div className="row-subtitle">{s.municipio ?? '—'}</div>
              <span className={`status-tag status-${s.status}`}>{STATUS_LABELS[s.status]}</span>
            </div>
          </div>
          <div className="sighting-actions">
            <Link to={`/registro/${s.id}`} className="icon-btn" aria-label="Ver registro">
              <Eye size={16} />
            </Link>
            {EDITABLE_STATUSES.includes(s.status) && (
              <Link to={`/registrar/${s.id}`} className="icon-btn" aria-label="Editar registro">
                <Pencil size={16} />
              </Link>
            )}
            <button
              className="icon-btn danger"
              aria-label="Excluir registro"
              onClick={() => remove(s.id)}
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
