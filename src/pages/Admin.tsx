import { Suspense, lazy, useEffect, useState } from 'react'
import { ShieldCheck, Users, BarChart3, Trash2, FileText, Flag } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/useAuth'
import SpeciesManagement from './SpeciesManagement'
import Approvals from './admin/Approvals'
import Approved from './admin/Approved'
import Reports from './admin/Reports'
import ContentManagement from './admin/ContentManagement'
import Trash from './admin/Trash'
import UserManagement from './admin/UserManagement'
const StatsPanel = lazy(() => import('./admin/StatsPanel'))

export default function Admin() {
  const { isModeratorOrAdmin, isAdmin } = useAuth()
  const [tab, setTab] = useState<
    | 'aprovacoes'
    | 'aprovados'
    | 'removidos'
    | 'denuncias'
    | 'estatisticas'
    | 'especies'
    | 'conteudo'
    | 'usuarios'
  >('aprovacoes')
  const [pendingReports, setPendingReports] = useState(0)
  useEffect(() => {
    if (!isAdmin) return
    supabase
      .from('reports')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'pendente')
      .then(({ count }) => setPendingReports(count ?? 0))
  }, [isAdmin, tab])

  if (!isModeratorOrAdmin)
    return <p className="center-note">Esta área é restrita a moderadores e administradores.</p>

  return (
    <div>
      <div className="page-header" style={{ paddingBottom: '0.8rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <ShieldCheck size={22} color="var(--vermelho)" />
          <h1 style={{ margin: 0 }}>Administração</h1>
        </div>
      </div>
      <div className="tab-row">
        <button
          className={tab === 'aprovacoes' ? 'active' : ''}
          onClick={() => setTab('aprovacoes')}
        >
          Aprovações
        </button>
        <button className={tab === 'aprovados' ? 'active' : ''} onClick={() => setTab('aprovados')}>
          Aprovados
        </button>
        {isAdmin && (
          <button
            className={tab === 'removidos' ? 'active' : ''}
            onClick={() => setTab('removidos')}
          >
            <Trash2 size={13} style={{ verticalAlign: '-2px', marginRight: '0.25rem' }} />
            Removidos
          </button>
        )}
        {isAdmin && (
          <button
            className={tab === 'denuncias' ? 'active' : ''}
            onClick={() => setTab('denuncias')}
          >
            <Flag size={13} style={{ verticalAlign: '-2px', marginRight: '0.25rem' }} />
            Denúncias{pendingReports > 0 ? ` (${pendingReports})` : ''}
          </button>
        )}
        {isAdmin && (
          <button
            className={tab === 'estatisticas' ? 'active' : ''}
            onClick={() => setTab('estatisticas')}
          >
            <BarChart3 size={13} style={{ verticalAlign: '-2px', marginRight: '0.25rem' }} />
            Estatísticas
          </button>
        )}
        {isAdmin && (
          <button className={tab === 'especies' ? 'active' : ''} onClick={() => setTab('especies')}>
            Espécies
          </button>
        )}
        {isAdmin && (
          <button className={tab === 'conteudo' ? 'active' : ''} onClick={() => setTab('conteudo')}>
            <FileText size={13} style={{ verticalAlign: '-2px', marginRight: '0.25rem' }} />
            Conteúdo
          </button>
        )}
        {isAdmin && (
          <button className={tab === 'usuarios' ? 'active' : ''} onClick={() => setTab('usuarios')}>
            <Users size={13} style={{ verticalAlign: '-2px', marginRight: '0.25rem' }} />
            Usuários
          </button>
        )}
      </div>
      <div className="page">
        {tab === 'aprovacoes' && <Approvals />}
        {tab === 'aprovados' && <Approved />}
        {tab === 'removidos' && isAdmin && <Trash />}
        {tab === 'denuncias' && isAdmin && <Reports />}
        {tab === 'estatisticas' && isAdmin && (
          <Suspense fallback={<p className="center-note">Carregando…</p>}>
            <StatsPanel onNavigate={setTab} />
          </Suspense>
        )}
        {tab === 'especies' && isAdmin && <SpeciesManagement />}
        {tab === 'conteudo' && isAdmin && <ContentManagement />}
        {tab === 'usuarios' && isAdmin && <UserManagement />}
      </div>
    </div>
  )
}
