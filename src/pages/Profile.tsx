import { Link, useSearchParams } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import { useAuth } from '../context/useAuth'
import ProfileForm from './profile/ProfileForm'
import MySightings from './profile/MySightings'

export default function Profile() {
  const { profile, session, isModeratorOrAdmin } = useAuth()
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') === 'meus-registros' ? 'meus-registros' : 'perfil'

  return (
    <div>
      <div className="profile-hero">
        <h1>{profile?.full_name || 'Perfil'}</h1>
        <p>{session?.user.email}</p>
      </div>
      <div className="tab-row">
        <button
          className={tab === 'perfil' ? 'active' : ''}
          onClick={() => setParams({ tab: 'perfil' })}
        >
          Meus dados
        </button>
        <button
          className={tab === 'meus-registros' ? 'active' : ''}
          onClick={() => setParams({ tab: 'meus-registros' })}
        >
          Avistamentos
        </button>
      </div>
      {isModeratorOrAdmin && (
        <div className="profile-admin-link">
          <Link to="/admin" className="btn btn-vermelho btn-sm btn-auto rounded">
            <ShieldCheck size={16} /> Administração
          </Link>
        </div>
      )}
      {tab === 'perfil' ? <ProfileForm /> : <MySightings />}
    </div>
  )
}
