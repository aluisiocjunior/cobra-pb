import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useFetch } from '../../lib/useFetch'
import { REVIEW_SELECT } from './queries'
import { useAuth } from '../../context/useAuth'
import SightingCard from './SightingCard'
import { type Item } from './types'

type RemovedBy = Record<string, { name: string; at: string }>

async function fetchTrash(): Promise<{ items: Item[]; removedBy: RemovedBy }> {
  const { data } = await supabase
    .from('sightings')
    .select(REVIEW_SELECT)
    .not('deleted_at', 'is', null)
    .order('deleted_at', { ascending: false })
    .limit(200)
  const items = (data as unknown as Item[]) ?? []
  const removedBy: RemovedBy = {}
  if (items.length > 0) {
    const { data: actions } = await supabase
      .from('moderation_actions')
      .select('sighting_id,created_at,actor:profiles!moderation_actions_actor_id_fkey(full_name)')
      .eq('action', 'removido')
      .in(
        'sighting_id',
        items.map((i) => i.id),
      )
      .order('created_at', { ascending: false })
    const rows =
      (actions as unknown as {
        sighting_id: string
        created_at: string
        actor: { full_name: string } | null
      }[]) ?? []
    for (const a of rows) {
      removedBy[a.sighting_id] ??= { name: a.actor?.full_name ?? '—', at: a.created_at }
    }
  }
  return { items, removedBy }
}

export default function Trash() {
  const { session } = useAuth()
  const { data, loading, reload } = useFetch(fetchTrash, 'trash')
  const items = data?.items ?? []
  const removedBy = data?.removedBy ?? {}
  const [busyId, setBusyId] = useState<string | null>(null)

  async function restore(id: string) {
    if (!session) return
    setBusyId(id)
    await supabase.from('sightings').update({ deleted_at: null }).eq('id', id)
    await supabase
      .from('moderation_actions')
      .insert({ sighting_id: id, actor_id: session.user.id, action: 'restaurado' })
    setBusyId(null)
    reload()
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
