import { useRef, useState } from 'react'
import { Upload, FileText } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useFetch } from '../../lib/useFetch'
import { useAuth } from '../../context/useAuth'

const CONTENT_PAGES: { key: string; label: string }[] = [
  { key: 'o_que_fazer', label: 'O que fazer ao ver uma cobra?' },
  { key: 'primeiros_socorros', label: 'Primeiros socorros' },
]

interface PageContentRow {
  content: string
  updated_at: string
  updater: { full_name: string } | null
}

async function fetchPageContent(pageKey: string): Promise<PageContentRow | null> {
  const { data } = await supabase
    .from('page_content')
    .select('content,updated_at,updater:profiles!page_content_updated_by_fkey(full_name)')
    .eq('key', pageKey)
    .maybeSingle()
  return data as unknown as PageContentRow | null
}

function ContentEditor({ pageKey, label }: { pageKey: string; label: string }) {
  const { session } = useAuth()
  const [draft, setDraft] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const { data: row, loading, reload } = useFetch(() => fetchPageContent(pageKey), pageKey)
  const value = draft ?? row?.content ?? ''
  const setValue = setDraft
  const updatedAt = row?.updated_at ?? null
  const updatedByName = row?.updater?.full_name ?? null

  async function save() {
    if (!session) return
    setSaving(true)
    setSaved(false)
    await supabase.from('page_content').upsert({
      key: pageKey,
      content: value,
      updated_by: session.user.id,
      updated_at: new Date().toISOString(),
    })
    setSaving(false)
    setSaved(true)
    setDraft(null)
    reload()
  }

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      setValue(String(reader.result ?? ''))
      setSaved(false)
    }
    reader.readAsText(file, 'utf-8')
    e.target.value = ''
  }

  return (
    <div className="card" style={{ marginBottom: '1.2rem' }}>
      <strong style={{ fontSize: '0.95rem', display: 'block', marginBottom: '0.3rem' }}>
        {label}
      </strong>
      {updatedAt && (
        <p className="hint" style={{ marginBottom: '0.6rem' }}>
          Última atualização: {new Date(updatedAt).toLocaleString('pt-BR')}
          {updatedByName && ` por ${updatedByName}`}
        </p>
      )}
      {loading ? (
        <p className="center-note">Carregando…</p>
      ) : (
        <>
          <textarea
            className="input"
            style={{
              minHeight: 220,
              fontFamily: 'inherit',
              lineHeight: 1.5,
              resize: 'vertical',
              width: '100%',
            }}
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
              setSaved(false)
            }}
          />
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.6rem' }}>
            <button
              className="btn btn-primary btn-sm btn-auto"
              style={{ borderRadius: '8px' }}
              disabled={saving}
              onClick={save}
            >
              {saving ? 'Salvando…' : 'Salvar'}
            </button>
            <button
              className="btn btn-outline btn-sm btn-auto"
              style={{ borderRadius: '8px' }}
              onClick={() => fileRef.current?.click()}
            >
              <Upload size={14} /> Carregar de arquivo (.txt)
            </button>
            <input
              ref={fileRef}
              type="file"
              accept=".txt,text/plain"
              style={{ display: 'none' }}
              onChange={onFile}
            />
          </div>
          {saved && (
            <p className="hint" style={{ color: 'var(--verde-seguro)', marginTop: '0.4rem' }}>
              Salvo. A página pública já reflete o novo texto.
            </p>
          )}
        </>
      )}
    </div>
  )
}

export default function ContentManagement() {
  return (
    <div>
      <p className="hint" style={{ marginBottom: '1rem' }}>
        <FileText size={13} style={{ verticalAlign: '-2px', marginRight: '0.3rem' }} />
        Texto simples (sem formatação/HTML) — use linhas em branco para separar parágrafos. O botão
        "LIGAR PARA O SAMU — 192" continua fixo, fora deste texto.
      </p>
      {CONTENT_PAGES.map((p) => (
        <ContentEditor key={p.key} pageKey={p.key} label={p.label} />
      ))}
    </div>
  )
}
