import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
export default function Login() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const { error } = await signIn(email, password)
    setLoading(false)
    if (error) {
      setError(error)
      return
    }
    const from = (location.state as { from?: { pathname: string } } | null)?.from?.pathname ?? '/'
    navigate(from, { replace: true })
  }
  return (
    <div
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--fundo)',
      }}
    >
      <div style={{ background: 'var(--vermelho)', padding: '2.5rem 1.4rem 1.5rem' }}>
        <h1 style={{ color: 'white', margin: 0, fontSize: '2rem', lineHeight: 1.1 }}>
          É uma cobra
          <br />
          venenosa?
        </h1>
      </div>
      <div style={{ flex: 1, padding: '1.8rem 1.4rem' }}>
        <h2 style={{ marginBottom: '0.3rem' }}>Entrar</h2>
        <p style={{ marginBottom: '1.8rem', fontSize: '0.92rem' }}>
          Entre para registrar avistamentos e acompanhar seus registros.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>E-mail</label>
            <input
              className="input"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
            />
          </div>
          <div className="field">
            <label>Senha</label>
            <input
              className="input"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          {error && (
            <p className="error-text" style={{ marginBottom: '1rem' }}>
              {error}
            </p>
          )}
          <button
            className="btn btn-primary"
            type="submit"
            disabled={loading}
            style={{ borderRadius: '999px', marginBottom: '1rem' }}
          >
            {loading ? 'Entrando…' : 'Entrar'}
          </button>
        </form>
        <p style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--cinza-medio)' }}>
          Não tem conta?{' '}
          <Link to="/cadastrar" style={{ fontWeight: 700 }}>
            Cadastre-se gratuitamente
          </Link>
        </p>
      </div>
    </div>
  )
}
