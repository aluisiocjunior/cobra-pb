import { supabase } from '../../lib/supabase'
import type { PendingMedia } from '../../components/PhotoUploader'
import { sightingPayload, type SightingForm } from './form'

const BUCKET = 'sighting-photos'

interface SaveInput {
  userId: string
  form: SightingForm
  suggestedName: string
  media: PendingMedia[]
  /** Presente ao editar um registro existente. */
  editId?: string
  /** Administrador editando o registro de outra pessoa (registra a ação no histórico). */
  editingOthers: boolean
  /** Mídias que já existiam ao abrir a edição: id -> URL pública. */
  existingMedia: Record<string, string>
}

const slugify = (name: string) =>
  name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9.]+/g, '-')
    .toLowerCase()

/** Caminho do arquivo dentro do bucket, a partir da URL pública. */
function storagePath(url: string): string | null {
  const marker = `/${BUCKET}/`
  const index = url.indexOf(marker)
  return index === -1 ? null : url.slice(index + marker.length)
}

async function createSighting(input: SaveInput, payload: ReturnType<typeof sightingPayload>) {
  const { data, error } = await supabase
    .from('sightings')
    .insert({ ...payload, user_id: input.userId, status: 'aguardando_revisao' })
    .select()
    .single()
  if (error) throw error
  return data.id as string
}

async function updateSighting(
  editId: string,
  input: SaveInput,
  payload: ReturnType<typeof sightingPayload>,
) {
  const { error } = await supabase.from('sightings').update(payload).eq('id', editId)
  if (error) throw error
  if (input.editingOthers) {
    await supabase
      .from('moderation_actions')
      .insert({ sighting_id: editId, actor_id: input.userId, action: 'edicao' })
  }
  // Mídias removidas durante a edição: apaga a linha e o arquivo.
  const kept = new Set(input.media.map((m) => m.existingId).filter(Boolean))
  for (const [id, url] of Object.entries(input.existingMedia)) {
    if (kept.has(id)) continue
    await supabase.from('sighting_photos').delete().eq('id', id)
    const path = storagePath(url)
    if (path) await supabase.storage.from(BUCKET).remove([path])
  }
}

/** Grava o avistamento (novo ou editado) e sincroniza fotos e vídeos. Devolve o id. */
export async function saveSighting(input: SaveInput): Promise<string> {
  const { form, media, userId, editId } = input
  const payload = sightingPayload(
    form,
    input.suggestedName,
    media.some((m) => m.mediaType === 'video'),
  )
  let sightingId: string
  if (editId) {
    await updateSighting(editId, input, payload)
    sightingId = editId
  } else {
    sightingId = await createSighting(input, payload)
  }

  for (const [index, item] of media.entries()) {
    const position = { is_primary: index === 0, order_index: index }
    if (item.existingId) {
      await supabase.from('sighting_photos').update(position).eq('id', item.existingId)
      continue
    }
    if (!item.file) continue
    const path = `${userId}/${sightingId}/${Date.now()}-${index}-${slugify(item.file.name)}`
    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(path, item.file, { contentType: item.file.type, upsert: false })
    if (error) continue
    const { publicUrl } = supabase.storage.from(BUCKET).getPublicUrl(path).data
    await supabase
      .from('sighting_photos')
      .insert({ sighting_id: sightingId, url: publicUrl, media_type: item.mediaType, ...position })
  }
  return sightingId
}
