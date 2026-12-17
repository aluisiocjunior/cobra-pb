import { Link } from 'react-router-dom'
import { BookOpen, Compass, Phone, ShieldAlert } from 'lucide-react'

/** Tela inicial do visitante: o essencial do guia e a emergência em evidência. */
export default function Landing() {
  return (
    <div className="landing">
      <div className="landing-photo">
        <img
          src="/images/cover.webp"
          alt="Cascavel enrolada entre folhas secas"
          width={1162}
          height={887}
          fetchPriority="high"
        />
        <span className="landing-tag">Caderno de campo · Paraíba</span>
        <a href="tel:192" className="landing-sos">
          <Phone size={14} /> SAMU 192
        </a>
        <span className="landing-credit">Foto: Washington L. S. Vieira</span>
      </div>

      <div className="landing-body">
        <h1>É uma cobra venenosa?</h1>
        <p className="landing-lead">
          Ajuda na identificação das serpentes causadoras de acidentes ofídicos no estado da
          Paraíba.
        </p>

        <Link to="/guia/identificacao" className="btn btn-vermelho rounded-full landing-cta">
          <BookOpen size={18} /> Como saber se uma cobra é peçonhenta?
        </Link>
        <div className="grid-2 landing-actions">
          <Link to="/guia/como-evitar-acidentes" className="btn btn-secondary rounded-md">
            <ShieldAlert size={16} /> Socorros
          </Link>
          <Link to="/explorar" className="btn btn-secondary rounded-md">
            <Compass size={16} /> Espécies
          </Link>
        </div>

        <p className="landing-signin">
          Já tem conta? <Link to="/entrar">Entrar</Link>
        </p>
        <p className="landing-note">
          Cadastro gratuito, necessário apenas para registrar avistamentos.{' '}
          <Link to="/cadastrar">Cadastre-se</Link>
        </p>
      </div>
    </div>
  )
}
