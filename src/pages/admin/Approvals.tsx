import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, X, MessageSquareWarning, Stethoscope, Pencil, Trash2 } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useFetch } from '../../lib/useFetch'
import { fetchSpeciesOptions } from '../../lib/queries'
import { fetchReviewItems } from './queries'
import { useAuth } from '../../context/useAuth'
import type { SightingStatus } from '../../lib/types'
import SightingCard from './SightingCard'

export default function Approvals() {
  const { session, isAdmin } = useAuth()
  const [busyId, setBusyId] = useState<string | null>(null)
  const [cc, setCc] = useState<Record<string, string>>({})

  const {
    data: items = [],
    setData,
    loading,
    reload: load,
  } = useFetch(() => fetchReviewItems('pendentes'), 'pendentes')
  const { data: species = [] } = useFetch(fetchSpeciesOptions, 'species')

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
    setData((list) => (list ?? []).filter((i) => i.id !== id))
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
