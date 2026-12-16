import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import NotFound from '../pages/NotFound'

interface Props {
  children: ReactNode
  /** `staff` = moderador ou admin; `admin` = somente administrador. Sem valor, basta estar logado. */
  requires?: 'staff' | 'admin'
}

/**
 * Protege rotas por autenticação e papel. Quem não tem permissão vê a página 404, sem pistas
 * de que a área existe. A segurança real está nas políticas RLS do banco; isto é a camada de UX.
 */
export default function ProtectedRoute({ children, requires }: Props) {
  const { isAuthenticated, isAdmin, isModeratorOrAdmin, profile, loading } = useAuth()
  const location = useLocation()

  if (loading || (isAuthenticated && !profile)) return <p className="center-note">Carregando…</p>
  if (!isAuthenticated) return <Navigate to="/entrar" state={{ from: location }} replace />
  if (requires === 'admin' && !isAdmin) return <NotFound />
  if (requires === 'staff' && !isModeratorOrAdmin) return <NotFound />
  return <>{children}</>
}
