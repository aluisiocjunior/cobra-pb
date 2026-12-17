import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

/** Botão flutuante "voltar ao topo", exibido depois de rolar a tela. */
export default function BackToTop({ threshold = 700 }: { threshold?: number }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > threshold)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  if (!visible) return null
  return (
    <button
      type="button"
      className="back-to-top"
      aria-label="Voltar ao topo"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <ArrowUp size={20} />
    </button>
  )
}
