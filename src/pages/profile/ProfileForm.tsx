import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../context/useAuth'
import PushSettings from './PushSettings'
import DataPrivacy from './DataPrivacy'

/** Aba "Meus dados": contato, preferências de notificação e privacidade. */
export default function ProfileForm() {
  const { profile, signOut, refreshProfile } = useAuth()
  const [phone, setPhone] = useState(profile?.phone ?? '')
  const [city, setCity] = useState(profile?.city ?? '')
  const [state, setState] = useState(profile?.state ?? 'PB')
  const [notifyEnabled, setNotifyEnabled] = useState(profile?.notify_enabled ?? true)
  const [phonePublic, setPhonePublic] = useState(profile?.phone_public ?? false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  async function save(e: React.FormEvent) {
    e.preventDefault()
    if (!profile) return
    setSaving(true)
    setSaved(false)
    await supabase
      .from('profiles')
      .update({ phone, city, state, notify_enabled: notifyEnabled, phone_public: phonePublic })
      .eq('id', profile.id)
    await refreshProfile()
    setSaving(false)
    setSaved(true)
  }

  return (
    <div className="page">
      <form onSubmit={save}>
        <div className="field">
          <label>Telefone</label>
          <input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
        <div className="grid-city">
          <div className="field">
            <label>Cidade</label>
            <input className="input" value={city} onChange={(e) => setCity(e.target.value)} />
          </div>
          <div className="field">
            <label>Estado</label>
            <input
              className="input"
              value={state}
              onChange={(e) => setState(e.target.value)}
              maxLength={2}
            />
          </div>
        </div>
        <div className="field">
          <label className="check-label">
            <input
              type="checkbox"
              checked={notifyEnabled}
              onChange={(e) => setNotifyEnabled(e.target.checked)}
            />
            Receber notificações
          </label>
        </div>
        <PushSettings />
        <div className="field">
          <label className="check-label">
            <input
              type="checkbox"
              checked={phonePublic}
              onChange={(e) => setPhonePublic(e.target.checked)}
            />
            Permitir que outros vejam meu telefone
          </label>
        </div>
        {saved && <p className="text-ok">Perfil atualizado.</p>}
        <button className="btn btn-primary rounded-full" type="submit" disabled={saving}>
          {saving ? 'Salvando…' : 'Salvar alterações'}
        </button>
      </form>
      <button
        type="button"
        className="btn btn-outline rounded-full sign-out"
        onClick={() => signOut()}
      >
        <LogOut size={16} /> Sair da conta
      </button>
      <DataPrivacy />
      <Link to="/privacidade" className="privacy-link">
        Política de Privacidade
      </Link>
    </div>
  )
}
