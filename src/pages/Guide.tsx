import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { GUIDE_SECTIONS, GUIDE_TITLE } from '../content/guide'
import { prefetchGuideImages } from '../lib/prefetchGuide'

/** Índice do guia: uma entrada por seção do documento, na ordem original. */
export default function Guide() {
  useEffect(() => {
    const timer = setTimeout(prefetchGuideImages, 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="page">
      <h1>{GUIDE_TITLE}</h1>
      <ol className="guide-toc">
        {GUIDE_SECTIONS.map((section, index) => (
          <li key={section.slug}>
            <Link
              to={`/guia/${section.slug}`}
              className={`guide-toc-item ${index === 0 ? 'primary' : ''} ${
                index === GUIDE_SECTIONS.length - 1 ? 'urgent' : ''
              }`}
            >
              <span className="guide-toc-number">{index + 1}</span>
              <span className="fill">
                {index === 0 && <small className="guide-toc-tag">Comece aqui</small>}
                {index === GUIDE_SECTIONS.length - 1 && (
                  <small className="guide-toc-tag">Em caso de acidente</small>
                )}
                {section.label}
              </span>
              <ChevronRight size={16} />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}
