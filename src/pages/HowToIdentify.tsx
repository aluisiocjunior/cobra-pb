import { GUIDE_TITLE, IDENTIFY_BLOCKS, type IdentifyBlock } from '../content/guide'

const IMAGE_DIR = '/identificacao'

function Figure({ block }: { block: Extract<IdentifyBlock, { type: 'figure' }> }) {
  const images = block.images.map((name, i) => (
    <figure className="figure" key={name}>
      <img src={`${IMAGE_DIR}/${name}.webp`} alt={block.alt} loading="lazy" />
      {block.labels && <figcaption>{block.labels[i]}</figcaption>}
    </figure>
  ))
  return (
    <>
      {block.images.length > 1 ? <div className="figure-pair">{images}</div> : images}
      <p className="figure-caption">{block.caption}</p>
    </>
  )
}

/** "Como identificar uma cobra?": conteúdo do guia, na ordem e com o texto do documento. */
export default function HowToIdentify() {
  return (
    <div className="page guide-section">
      <span className="eyebrow">{GUIDE_TITLE}</span>
      <h1>Como identificar uma cobra?</h1>
      {IDENTIFY_BLOCKS.map((block, index) => {
        if (block.type === 'figure') return <Figure block={block} key={index} />
        if (block.type === 'h2') return <h2 key={index}>{block.text}</h2>
        return <p key={index}>{block.text}</p>
      })}
    </div>
  )
}
