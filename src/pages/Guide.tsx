import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { GUIDE_SECTIONS, GUIDE_TITLE } from '../content/guide'

/** Índice do guia: uma entrada por seção do documento, na ordem original. */
export default function Guide() {
  return (
    <div className="page">
      <h1>{GUIDE_TITLE}</h1>
      <ol className="guide-toc">
        {GUIDE_SECTIONS.map((section, index) => (
          <li key={section.slug}>
            <Link to={`/guia/${section.slug}`} className="guide-toc-item">
              <span className="guide-toc-number">{index + 1}</span>
              <span className="fill">{section.label}</span>
              <ChevronRight size={16} />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}
