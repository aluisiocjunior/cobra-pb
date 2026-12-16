import { useRef, useState } from 'react'
import { Loader2, Upload } from 'lucide-react'
import { uploadSpeciesImage } from './storage'

interface Props {
  label: string
  value: string
  onChange: (url: string) => void
  /** Base do nome do arquivo enviado (ex.: nome da espécie). */
  fileName: string
  maxDimension: number
  onError: (message: string) => void
}

/** Campo de imagem: pré-visualização, envio do dispositivo ou URL manual. */
export default function ImageField({
  label,
  value,
  onChange,
  fileName,
  maxDimension,
  onError,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)

  async function upload(file: File) {
    setUploading(true)
    try {
      onChange(await uploadSpeciesImage(file, fileName, maxDimension))
    } catch (err) {
      onError((err as Error).message)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="field">
      <label>{label}</label>
      {value && (
        <div className="image-preview">
          <img src={value} alt="" className="cover" />
        </div>
      )}
      <div className="row">
        <button
          type="button"
          className="btn btn-outline btn-sm btn-auto rounded"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
        >
          {uploading ? (
            <>
              <Loader2 size={14} className="spin" /> Enviando…
            </>
          ) : (
            <>
              <Upload size={14} /> Enviar do dispositivo
            </>
          )}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) upload(file)
            e.target.value = ''
          }}
        />
      </div>
      <input
        className="input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="…ou cole uma URL (https:// ou /caminho)"
      />
    </div>
  )
}
