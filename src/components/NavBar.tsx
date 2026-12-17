import { NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { supabase } from '../lib/supabase'
import { useFetch } from '../lib/useFetch'
import { PND } from '../pages/admin/types'
import { House, Compass, BookOpen, Plus, User } from 'lucide-react'
/** Quantidade de avistamentos aguardando moderação (0 para quem não é moderador). */
async function countPending(enabled: boolean): Promise<number> {
  if (!enabled) return 0
  const { count } = await supabase
    .from('sightings')
    .select('id', { count: 'exact', head: true })
    .in('status', PND)
    .is('deleted_at', null)
  return count ?? 0
}

export default function NavBar() {
  const { pathname } = useLocation()
  const { isModeratorOrAdmin } = useAuth()
  // Reconsulta a cada troca de tela, para o contador acompanhar as aprovações.
  const { data: pending = 0 } = useFetch(
    () => countPending(isModeratorOrAdmin),
    `pending:${isModeratorOrAdmin}:${pathname}`,
  )
  return (
    <nav className="bottom-nav">
      <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
        <span className="nav-icon-pill">
          <House className="nav-icon" strokeWidth={1.8} />
        </span>
        Início
      </NavLink>
      <NavLink to="/guia" className={({ isActive }) => (isActive ? 'active' : '')}>
        <span className="nav-icon-pill">
          <BookOpen className="nav-icon" strokeWidth={1.8} />
        </span>
        Guia
      </NavLink>
      <NavLink
        to="/registrar"
        className={({ isActive }) => 'cta-registrar' + (isActive ? ' active' : '')}
      >
        <span className="nav-icon-wrap">
          <Plus className="nav-icon" strokeWidth={2.4} color="white" />
        </span>
        <span className="sr-only">Registrar avistamento</span>
      </NavLink>
      <NavLink
        to="/explorar"
        className={({ isActive }) => (isActive || pathname === '/mapa' ? 'active' : '')}
      >
        <span className="nav-icon-pill">
          <Compass className="nav-icon" strokeWidth={1.8} />
        </span>
        Explorar
      </NavLink>
      <NavLink to="/perfil" className={({ isActive }) => (isActive ? 'active' : '')}>
        <span className="nav-icon-pill">
          <User className="nav-icon" strokeWidth={1.8} />
          {pending > 0 && (
            <span className="nav-badge" aria-label={`${pending} aguardando moderação`}>
              {pending > 9 ? '9+' : pending}
            </span>
          )}
        </span>
        Perfil
      </NavLink>
    </nav>
  )
}
