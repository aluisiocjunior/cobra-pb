import { GUIDE_SECTIONS } from '../content/guide'

interface NetworkInformation {
  saveData?: boolean
  effectiveType?: string
}

let started = false

/**
 * Baixa em segundo plano as imagens do guia, uma por vez, para que ele funcione offline
 * (o texto já vem junto com o app). Respeita o modo de economia de dados e conexões lentas.
 */
export function prefetchGuideImages(): void {
  if (started || !navigator.onLine) return
  const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection
  if (connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType ?? '')) return
  started = true

  const urls = [
    ...new Set(
      GUIDE_SECTIONS.flatMap((section) =>
        section.blocks.flatMap((block) =>
          block.type === 'figure' ? block.images.map((image) => image.src) : [],
        ),
      ),
    ),
  ]
  let next = 0
  const loadNext = () => {
    if (next >= urls.length) return
    const image = new Image()
    image.onload = image.onerror = () => setTimeout(loadNext, 150)
    image.src = urls[next++]
  }
  loadNext()
}
