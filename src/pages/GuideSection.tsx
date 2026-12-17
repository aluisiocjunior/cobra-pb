import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Phone } from 'lucide-react'
import { GUIDE_SECTIONS, GUIDE_TITLE, type GuideBlock } from '../content/guide'
import BackToTop from '../components/BackToTop'
import { fetchCatalog, usePageContent } from '../lib/queries'
import { useFetch } from '../lib/useFetch'
import GuideBlocks from './guide/GuideBlocks'
import NotFound from './NotFound'

const CARE_SLUG = 'como-evitar-acidentes'

/** Parágrafos de texto de uma seção (sem títulos nem figuras). */
const paragraphs = (blocks: GuideBlock[]) =>
  blocks.flatMap((block) => (block.type === 'p' ? [block.text] : []))

/**
 * Última seção do guia. O texto vem de `page_content` (editável no painel admin) e, na falta dele,
 * do próprio documento: dois parágrafos de prevenção e dois de primeiros socorros.
 */
function CareText({ blocks }: { blocks: GuideBlock[] }) {
  const [prevention1, prevention2, firstAid1, firstAid2] = paragraphs(blocks)
  const prevention = usePageContent('o_que_fazer', `${prevention1}\n\n${prevention2}`)
  const firstAid = usePageContent('primeiros_socorros', `${firstAid1}\n\n${firstAid2}`)
  return (
    <>
      {[...prevention.split(/\n\s*\n/), ...firstAid.split(/\n\s*\n/)].map((text) => (
        <p key={text}>{text}</p>
      ))}
    </>
  )
}

/** Uma tela do guia: reproduz uma seção do documento, com navegação para anterior e próxima. */
export default function GuideSection() {
  const { slug } = useParams()
  const index = GUIDE_SECTIONS.findIndex((s) => s.slug === slug)
  const { data: catalog } = useFetch(fetchCatalog, 'catalog')
  const speciesIds = useMemo(
    () => new Map((catalog ?? []).map((s) => [s.scientific_name, s.id])),
    [catalog],
  )
  if (index === -1) return <NotFound />

  const section = GUIDE_SECTIONS[index]
  const previous = GUIDE_SECTIONS[index - 1]
  const next = GUIDE_SECTIONS[index + 1]
  const isCare = section.slug === CARE_SLUG
  const [first, ...rest] = section.blocks
  const hasHeading = first.type !== 'p' && first.type !== 'figure'
  const heading = hasHeading ? first.text : section.label
  const body = hasHeading ? rest : section.blocks
  // Atalhos para as espécies da seção (o texto do guia não muda; é só navegação).
  const shortcuts = body.flatMap((block, i) =>
    block.type === 'species' ? [{ id: `sp-${i}`, label: block.text.split(' (')[0] }] : [],
  )

  return (
    <div className="page guide-section">
      {index > 0 && <span className="eyebrow">{GUIDE_TITLE}</span>}
      <h1>{heading}</h1>
      {isCare && (
        <a href="tel:192" className="samu-btn mb-lg">
          <Phone size={20} /> LIGAR PARA O SAMU — 192
        </a>
      )}
      {shortcuts.length > 1 && (
        <nav className="guide-chips" aria-label="Espécies desta seção">
          {shortcuts.map((shortcut) => (
            <button
              key={shortcut.id}
              type="button"
              onClick={() =>
                document.getElementById(shortcut.id)?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              {shortcut.label}
            </button>
          ))}
        </nav>
      )}
      {isCare ? <CareText blocks={body} /> : <GuideBlocks blocks={body} speciesIds={speciesIds} />}
      <nav className="guide-pager">
        {previous ? (
          <Link to={`/guia/${previous.slug}`}>
            <ChevronLeft size={16} /> {index}. {previous.label}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/guia/${next.slug}`}>
            {index + 2}. {next.label} <ChevronRight size={16} />
          </Link>
        ) : (
          <Link to="/guia">{GUIDE_TITLE}</Link>
        )}
      </nav>
      <BackToTop />
    </div>
  )
}
