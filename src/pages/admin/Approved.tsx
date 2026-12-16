import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Pencil, Trash2 } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useFetch } from '../../lib/useFetch'
import { fetchSpeciesOptions } from '../../lib/queries'
import { fetchReviewItems } from './queries'
import { useAuth } from '../../context/useAuth'
import SightingCard from './SightingCard'

export default function Approved() {
  const { session, isAdmin } = useAuth()
  const [busyId, setBusyId] = useState<string | null>(null)
  const [cc, setCc] = useState<Record<string, string>>({})

  const {
    data: items = [],
    setData,
    loading,
    reload: load,
  } = useFetch(() => fetchReviewItems('aprovados'), 'aprovados')
  const { data: species = [] } = useFetch(fetchSpeciesOptions, 'species')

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
    setData((list) => (list ?? []).filter((i) => i.id !== id))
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
