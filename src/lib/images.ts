const LOCAL_SPECIES_PHOTO = /^\/species\/([a-z0-9-]+?)(?:-2)?\.(?:jpg|webp)$/

/** Miniatura (400 px) das fotos locais do catálogo; URLs externas são devolvidas sem alteração. */
export function speciesThumb(url: string | null): string | null {
  const slug = url?.match(LOCAL_SPECIES_PHOTO)?.[1]
  return slug ? `/species/thumb/${slug}.webp` : url
}
