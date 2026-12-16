import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page">
      <p className="center-note">Página não encontrada.</p>
      <Link to="/" className="btn btn-outline">
        Voltar ao início
      </Link>
    </div>
  )
}
