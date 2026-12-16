import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../context/useAuth'
import { useFetch } from '../../lib/useFetch'
import type { Role } from '../../lib/types'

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

async function fetchUsers(): Promise<UserRow[]> {
  const { data } = await supabase
    .from('profiles')
    .select('id,full_name,city,role,active,created_at')
    .order('created_at', { ascending: false })
  return (data as UserRow[]) ?? []
}

export default function UserManagement() {
  const { profile } = useAuth()
  const [busyId, setBusyId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const { data: users = [], loading, reload: load } = useFetch(fetchUsers, 'users')

  async function update(id: string, changes: Partial<Pick<UserRow, 'role' | 'active'>>) {
    setBusyId(id)
    setError(null)
    const { error: err } = await supabase.from('profiles').update(changes).eq('id', id)
    if (err) setError(err.message)
    setBusyId(null)
    load()
  }

  return (
    <div>
      {error && <p className="banner banner-warn">{error}</p>}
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
                  {u.id === profile?.id && ' (você)'}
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
                disabled={busyId === u.id || u.id === profile?.id}
                onChange={(e) => update(u.id, { role: e.target.value as Role })}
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
                disabled={busyId === u.id || u.id === profile?.id}
                onClick={() => update(u.id, { active: !u.active })}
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
