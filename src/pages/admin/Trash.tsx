import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useLoadMore } from '../../lib/useLoadMore'
import LoadMoreButton from '../../components/LoadMoreButton'
import { REVIEW_SELECT } from './queries'
import { useAuth } from '../../context/useAuth'
import SightingCard from './SightingCard'
import { type Item } from './types'

async function fetchTrash(limit: number): Promise<Item[]> {
  const { data } = await supabase
    .from('sightings')
    .select(REVIEW_SELECT)
    .not('deleted_at', 'is', null)
    .order('deleted_at', { ascending: false })
    .limit(limit)
  const items = (data as unknown as Item[]) ?? []
  if (items.length === 0) return items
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
  // A ação mais recente de cada registro indica quem o removeu.
  for (const action of rows) {
    const item = items.find((i) => i.id === action.sighting_id)
    if (item && !item.removed) {
      item.removed = { name: action.actor?.full_name ?? '—', at: action.created_at }
    }
  }
  return items
}

export default function Trash() {
  const { session } = useAuth()
  const { items, loading, reload, hasMore, loadMore } = useLoadMore(fetchTrash, 20, 'trash')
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
        Avistamentos removidos ficam preservados no banco e somem de todas as listagens públicas.
        Restaurar devolve o registro exatamente ao status em que estava antes de ser removido.
      </p>
      {loading && <p className="center-note">Carregando…</p>}
      {!loading && items.length === 0 && <p className="center-note">Nenhum registro removido.</p>}
      <div className="stack-lg">
        {items.map((it) => (
          <SightingCard
            key={it.id}
            it={it}
            footer={
              <>
                {it.removed && (
                  <p className="hint mb-sm">
                    Removido por <strong>{it.removed.name}</strong> em{' '}
                    {new Date(it.removed.at).toLocaleString('pt-BR')}
                  </p>
                )}
                <button
                  className="btn btn-secondary btn-sm btn-auto rounded"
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
      <LoadMoreButton visible={hasMore} loading={loading && items.length > 0} onClick={loadMore} />
    </div>
  )
}
