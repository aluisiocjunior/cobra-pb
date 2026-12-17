import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import type { GuideBlock } from '../../content/guide'

type Figure = Extract<GuideBlock, { type: 'figure' }>

function GuideFigure({ figure }: { figure: Figure }) {
  const images = figure.images.map((image, index) => (
    <figure className="figure" key={image.src}>
      <img
        src={image.src}
        width={image.width}
        height={image.height}
        alt={figure.caption ?? ''}
        loading="lazy"
        decoding="async"
      />
      {figure.labels && <figcaption>{figure.labels[index]}</figcaption>}
    </figure>
  ))
  return (
    <>
      {figure.images.length > 1 ? <div className="figure-pair">{images}</div> : images}
      {figure.caption && <p className="figure-caption">{figure.caption}</p>}
    </>
  )
}

interface Props {
  blocks: GuideBlock[]
  /** Id da espécie no catálogo, por nome científico (para abrir a página de registros). */
  speciesIds: Map<string, string>
}

/** Renderiza os blocos do guia na ordem do documento. */
export default function GuideBlocks({ blocks, speciesIds }: Props) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'figure':
            return <GuideFigure figure={block} key={index} />
          case 'title':
          case 'family':
            return (
              <h2 className="guide-heading-1" key={index}>
                {block.text}
              </h2>
            )
          case 'genus':
            return (
              <h3 className="guide-heading-2" key={index}>
                {block.text}
              </h3>
            )
          case 'subheading':
            return (
              <h3 className="guide-heading-3" id={`sp-${index}`} key={index}>
                {block.text}
              </h3>
            )
          case 'species': {
            const id = speciesIds.get(block.scientificName)
            return (
              <h3 className="guide-heading-3" id={`sp-${index}`} key={index}>
                {id ? (
                  <Link to={`/explorar/especie/${id}`} className="guide-species-link">
                    {block.text} <ChevronRight size={14} className="icon-inline" />
                  </Link>
                ) : (
                  block.text
                )}
              </h3>
            )
          }
          default:
            return <p key={index}>{block.text}</p>
        }
      })}
    </>
  )
}
