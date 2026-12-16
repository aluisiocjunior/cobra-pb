import { supabase } from '../../lib/supabase'
import { compressImage } from '../../lib/imageCompression'

const BUCKET = 'species-photos'

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/** Comprime a imagem para WebP e envia ao bucket público de espécies. Devolve a URL pública. */
export async function uploadSpeciesImage(
  file: File,
  name: string,
  maxDimension: number,
): Promise<string> {
  const webp = await compressImage(file, { maxDimension, quality: 0.78, type: 'image/webp' })
  const extension = webp.type === 'image/webp' ? 'webp' : (webp.name.split('.').pop() ?? 'jpg')
  const path = `${slugify(name) || 'especie'}-${Date.now()}.${extension}`
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, webp, { contentType: webp.type, upsert: false })
  if (error) throw new Error(error.message)
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl
}

/** Remove do bucket o arquivo de uma URL pública; URLs de outras origens são ignoradas. */
export async function removeSpeciesImage(url: string): Promise<void> {
  const marker = `/${BUCKET}/`
  const index = url.indexOf(marker)
  if (index !== -1) await supabase.storage.from(BUCKET).remove([url.slice(index + marker.length)])
}
