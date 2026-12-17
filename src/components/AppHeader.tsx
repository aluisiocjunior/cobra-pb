import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ChevronLeft, LogIn, Search, ShieldAlert } from 'lucide-react'
import { useAuth } from '../context/useAuth'

/** Caminho da última seção do guia: como evitar acidentes e o que fazer em caso de picada. */
export const CARE_PATH = '/guia/como-evitar-acidentes'

/** Telas de detalhe mostram o botão voltar; para cada prefixo, o destino quando não há histórico. */
const BACK_FALLBACKS: [prefix: string, fallback: string][] = [
  ['/explorar/especie/', '/explorar'],
  ['/registro/', '/explorar?tab=registros'],
  ['/guia/', '/guia'],
  ['/registrar/', '/perfil?tab=meus-registros'],
  ['/admin/', '/admin'],
  ['/admin', '/perfil'],
  ['/buscar', '/'],
  ['/entrar', '/'],
  ['/cadastrar', '/'],
  ['/privacidade', '/'],
]

function BrandMark() {
  return (
    <span className="brand-mark">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M8 2C5 2 2 4 2 8s3 6 6 6 6-3 6-6-2-6-6-6z"
          stroke="white"
          strokeWidth="1.5"
          fill="none"
        />
        <path d="M5 8c0-1.7 1.3-3 3-3" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </span>
  )
}

export default function AppHeader() {
  const { isAuthenticated } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const back = BACK_FALLBACKS.find(([prefix]) => location.pathname.startsWith(prefix))

  function goBack() {
    // `key` é "default" na primeira tela da sessão: sem histórico para voltar.
    if (location.key !== 'default') navigate(-1)
    else if (back) navigate(back[1], { replace: true })
  }

  return (
    <header className={`app-header ${back ? 'has-back' : ''}`}>
      {back && (
        <button type="button" className="header-back" aria-label="Voltar" onClick={goBack}>
          <ChevronLeft size={22} />
        </button>
      )}
      <Link to="/" className="brand">
        <BrandMark />
        <span className="brand-name">É uma cobra venenosa?</span>
      </Link>
      <div className="flex-1" />
      <Link to="/buscar" className="header-icon" aria-label="Buscar">
        <Search size={19} />
      </Link>
      <Link to={CARE_PATH} className="header-sos" aria-label="Socorros">
        <ShieldAlert size={18} /> Socorros
      </Link>
      {!isAuthenticated && (
        <Link to="/entrar" className="header-icon header-login" aria-label="Entrar">
          <LogIn size={19} />
        </Link>
      )}
    </header>
  )
}
