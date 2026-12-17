import { Link, useLocation, useSearchParams } from 'react-router-dom'

const TABS = [
  { key: 'catalogo', label: 'Espécies', to: '/explorar?tab=catalogo' },
  { key: 'registros', label: 'Avistamentos', to: '/explorar?tab=registros' },
  { key: 'mapa', label: 'Mapa', to: '/mapa' },
]

/** Abas de Explorar: espécies, registros e mapa (o mapa é uma rota própria). */
export default function ExploreTabs() {
  const { pathname } = useLocation()
  const [params] = useSearchParams()
  const active =
    pathname === '/mapa' ? 'mapa' : params.get('tab') === 'registros' ? 'registros' : 'catalogo'
  return (
    <nav className="tab-row">
      {TABS.map((tab) => (
        <Link key={tab.key} to={tab.to} className={tab.key === active ? 'active' : ''}>
          {tab.label}
        </Link>
      ))}
    </nav>
  )
}
