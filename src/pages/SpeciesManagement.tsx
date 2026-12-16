import { useState } from 'react'
import { Eye, EyeOff, Pencil, Plus } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { speciesThumb } from '../lib/images'
import { useFetch } from '../lib/useFetch'
import { useAuth } from '../context/useAuth'
import type { Species } from '../lib/types'
import SpeciesForm from './species-admin/SpeciesForm'
import {
  EMPTY_SPECIES_FORM,
  formFromSpecies,
  speciesPayload,
  type SpeciesFormState,
} from './species-admin/speciesForm'

async function fetchAllSpecies(): Promise<Species[]> {
  const { data } = await supabase.from('species').select('*').order('common_name')
  return (data as Species[]) ?? []
}

const inCatalog = (s: Species) =>
  (s.occurrence_regions ?? []).some((r) => r === 'Paraíba' || r === 'Caatinga')

export default function SpeciesManagement() {
  const { isAdmin } = useAuth()
  const { data, loading, reload } = useFetch(fetchAllSpecies, 'species-admin')
  const species = data ?? []
  const [form, setForm] = useState<SpeciesFormState | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!isAdmin) return <p className="center-note">Esta área é restrita a administradores.</p>

  function open(next: SpeciesFormState) {
    setForm(next)
    setError(null)
  }

  async function save() {
    if (!form) return
    if (!form.common_name.trim() || !form.scientific_name.trim()) {
      setError('Nome popular e nome científico são obrigatórios.')
      return
    }
    setSaving(true)
    setError(null)
    const payload = speciesPayload(form)
    const { error: failure } = form.id
      ? await supabase.from('species').update(payload).eq('id', form.id)
      : await supabase.from('species').insert(payload)
    setSaving(false)
    if (failure) {
      setError(failure.message)
      return
    }
    setForm(null)
    reload()
  }

  async function toggleActive(s: Species) {
    await supabase.from('species').update({ active: !s.active }).eq('id', s.id)
    reload()
  }

  if (form) {
    return (
      <SpeciesForm
        form={form}
        onChange={(patch) => setForm({ ...form, ...patch })}
        onSave={save}
        onClose={() => setForm(null)}
        onError={setError}
        saving={saving}
        error={error}
      />
    )
  }

  return (
    <div className="page">
      <div className="row-between page-toolbar">
        <h1>Gestão de espécies</h1>
        <button
          className="btn btn-vermelho btn-sm btn-auto rounded"
          onClick={() => open({ ...EMPTY_SPECIES_FORM })}
        >
          <Plus size={14} /> Nova
        </button>
      </div>
      {loading && <p className="center-note">Carregando…</p>}
      <div className="stack">
        {species.map((s) => (
          <div className={`card species-row ${s.active ? '' : 'inactive'}`} key={s.id}>
            <div className="species-row-photo">
              {s.image_url && (
                <img src={speciesThumb(s.image_url) ?? undefined} alt="" className="cover" />
              )}
            </div>
            <div className="fill">
              <div className="row-title">
                {s.common_name}
                {!s.active && ' (inativa)'}
              </div>
              <div className="row-subtitle scientific">{s.scientific_name}</div>
              <span
                className={`selo selo-sm ${s.venomous ? 'selo-peconhenta' : 'selo-nao-peconhenta'}`}
              >
                {s.venomous ? 'Peçonhenta' : 'Não peçonhenta'}
              </span>
              {!inCatalog(s) && (
                <span className="selo selo-sm selo-aguardando">Fora do catálogo público</span>
              )}
            </div>
            <div className="species-row-actions">
              <button
                className="icon-btn"
                aria-label="Editar"
                onClick={() => open(formFromSpecies(s))}
              >
                <Pencil size={15} />
              </button>
              <button
                className="icon-btn"
                aria-label={s.active ? 'Desativar' : 'Ativar'}
                onClick={() => toggleActive(s)}
              >
                {s.active ? <EyeOff size={15} /> : <Eye size={15} className="icon-ok" />}
              </button>
            </div>
          </div>
        ))}
        {!loading && species.length === 0 && (
          <p className="center-note">Nenhuma espécie cadastrada.</p>
        )}
      </div>
    </div>
  )
}
