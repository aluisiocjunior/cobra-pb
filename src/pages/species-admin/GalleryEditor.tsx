import { useRef, useState } from 'react'
import { ImagePlus, Trash2 } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useFetch } from '../../lib/useFetch'
import type { SpeciesPhoto } from '../../lib/types'
import { removeSpeciesImage, uploadSpeciesImage } from './storage'

async function fetchGallery(speciesId: string): Promise<SpeciesPhoto[]> {
  const { data } = await supabase
    .from('species_photos')
    .select('*')
    .eq('species_id', speciesId)
    .order('order_index')
  return (data as SpeciesPhoto[]) ?? []
}

/** Fotos adicionais da espécie, cada uma com seu crédito. */
export default function GalleryEditor({ speciesId, name }: { speciesId: string; name: string }) {
  const { data, reload } = useFetch(() => fetchGallery(speciesId), speciesId)
  const photos = data ?? []
  const inputRef = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function add(file: File) {
    setBusy(true)
    setError(null)
    try {
      const url = await uploadSpeciesImage(file, name, 960)
      const nextOrder = photos.reduce((max, p) => Math.max(max, p.order_index), 0) + 1
      const { error: insertError } = await supabase
        .from('species_photos')
        .insert({ species_id: speciesId, url, is_primary: false, order_index: nextOrder })
      if (insertError) throw new Error(insertError.message)
      reload()
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  async function saveCredit(photo: SpeciesPhoto, credit: string) {
    const value = credit.trim() || null
    if (value === (photo.credit ?? null)) return
    await supabase.from('species_photos').update({ credit: value }).eq('id', photo.id)
    reload()
  }

  async function remove(photo: SpeciesPhoto) {
    if (!window.confirm('Remover esta foto da galeria?')) return
    await supabase.from('species_photos').delete().eq('id', photo.id)
    await removeSpeciesImage(photo.url)
    reload()
  }

  return (
    <div className="field">
      <label>Fotos adicionais</label>
      <div className="stack">
        {photos.map((photo) => (
          <div key={photo.id} className="gallery-item">
            <div className="image-preview">
              <img src={photo.url} alt="" className="cover" />
            </div>
            <input
              className="input fill"
              defaultValue={photo.credit ?? ''}
              placeholder="Crédito da foto (autor, local)"
              onBlur={(e) => saveCredit(photo, e.target.value)}
            />
            <button
              type="button"
              className="icon-btn danger"
              aria-label="Remover foto"
              onClick={() => remove(photo)}
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="btn btn-outline btn-sm btn-auto rounded"
        onClick={() => inputRef.current?.click()}
        disabled={busy}
      >
        <ImagePlus size={14} /> {busy ? 'Enviando…' : 'Adicionar foto'}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) add(file)
          e.target.value = ''
        }}
      />
      {error && <p className="error-text">{error}</p>}
    </div>
  )
}
