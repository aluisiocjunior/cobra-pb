import { Suspense, lazy } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { WifiOff } from 'lucide-react'
import { useAuth } from './context/useAuth'
import { useOnlineStatus } from './lib/useOnlineStatus'
import NavBar from './components/NavBar'
import AppHeader, { CARE_PATH } from './components/AppHeader'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Guide from './pages/Guide'
import Search from './pages/Search'
import GuideSection from './pages/GuideSection'
import Login from './pages/Login'
import Signup from './pages/Signup'
import NotFound from './pages/NotFound'
const SpeciesDetail = lazy(() => import('./pages/SpeciesDetail'))
const RegisterSighting = lazy(() => import('./pages/RegisterSighting'))
const Profile = lazy(() => import('./pages/Profile'))
const MapPage = lazy(() => import('./pages/MapPage'))
const RecordDetail = lazy(() => import('./pages/RecordDetail'))
const SpeciesManagement = lazy(() => import('./pages/SpeciesManagement'))
const Admin = lazy(() => import('./pages/Admin'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
export default function App() {
  const { isAuthenticated, loading } = useAuth()
  const location = useLocation()
  const isOnline = useOnlineStatus()
  const isLandingScreen = location.pathname === '/' && !isAuthenticated && !loading
  return (
    <div className="app-shell">
      {!isOnline && (
        <div
          style={{
            background: 'var(--preto)',
            color: 'var(--branco)',
            fontSize: '0.75rem',
            fontWeight: 600,
            textAlign: 'center',
            padding: '0.4rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.4rem',
          }}
        >
          <WifiOff size={13} /> Você está offline — mostrando dados salvos anteriormente
        </div>
      )}
      {!isLandingScreen && <AppHeader />}
      <main
        className="app-main"
        style={isLandingScreen ? { padding: 0, maxWidth: 'none' } : undefined}
      >
        <Suspense fallback={<p className="center-note">Carregando…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explorar" element={<Explore />} />
            <Route path="/explorar/especie/:id" element={<SpeciesDetail />} />
            <Route path="/mapa" element={<MapPage />} />
            <Route path="/registro/:id" element={<RecordDetail />} />
            <Route path="/buscar" element={<Search />} />
            <Route path="/guia" element={<Guide />} />
            <Route path="/guia/:slug" element={<GuideSection />} />
            <Route
              path="/como-identificar"
              element={<Navigate to="/guia/identificacao" replace />}
            />
            <Route path="/o-que-fazer" element={<Navigate to={CARE_PATH} replace />} />
            <Route path="/primeiros-socorros" element={<Navigate to={CARE_PATH} replace />} />
            <Route path="/entrar" element={<Login />} />
            <Route path="/cadastrar" element={<Signup />} />
            <Route
              path="/registrar"
              element={
                <ProtectedRoute>
                  <RegisterSighting />
                </ProtectedRoute>
              }
            />
            <Route
              path="/registrar/:id"
              element={
                <ProtectedRoute>
                  <RegisterSighting />
                </ProtectedRoute>
              }
            />
            <Route
              path="/perfil"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <ProtectedRoute requires="staff">
                  <Admin />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/especies"
              element={
                <ProtectedRoute requires="admin">
                  <SpeciesManagement />
                </ProtectedRoute>
              }
            />
            <Route path="/privacidade" element={<PrivacyPolicy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      {!isLandingScreen && <NavBar />}
    </div>
  )
}
