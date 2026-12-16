import { X } from 'lucide-react'
import ChoiceChips from '../../components/ChoiceChips'
import Field from '../../components/Field'
import type { SpeciesFormState } from './speciesForm'
import ImageField from './ImageField'
import GalleryEditor from './GalleryEditor'

interface Props {
  form: SpeciesFormState
  onChange: (patch: Partial<SpeciesFormState>) => void
  onSave: () => void
  onClose: () => void
  onError: (message: string) => void
  saving: boolean
  error: string | null
}

const CLASSIFICATION = [
  { label: 'Peçonhenta', value: true },
  { label: 'Não peçonhenta', value: false },
]

export default function SpeciesForm({
  form,
  onChange,
  onSave,
  onClose,
  onError,
  saving,
  error,
}: Props) {
  const text = (key: keyof SpeciesFormState) => ({
    className: 'input',
    value: form[key] as string,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange({ [key]: e.target.value }),
  })

  return (
    <div className="page">
      <div className="row-between page-toolbar">
        <h1>{form.id ? 'Editar espécie' : 'Nova espécie'}</h1>
        <button type="button" className="icon-plain" aria-label="Fechar" onClick={onClose}>
          <X size={22} />
        </button>
      </div>

      <Field label="Nome popular *">
        <input {...text('common_name')} />
      </Field>
      <Field label="Nome científico *">
        <input {...text('scientific_name')} placeholder="Gênero espécie" />
      </Field>
      <div className="grid-2">
        <Field label="Família">
          <input {...text('family')} />
        </Field>
        <Field label="Gênero">
          <input {...text('genus')} />
        </Field>
      </div>
      <Field label="Classificação *">
        <ChoiceChips
          options={CLASSIFICATION}
          value={form.venomous}
          onChange={(venomous) => onChange({ venomous })}
        />
      </Field>

      <ImageField
        label="Foto principal"
        value={form.image_url}
        onChange={(image_url) => onChange({ image_url })}
        fileName={form.common_name}
        maxDimension={960}
        onError={onError}
      />
      <Field label="Legenda da foto principal">
        <textarea
          {...text('photo_caption')}
          placeholder="Exemplar de …, registrado no município de … (Foto: autor)"
        />
      </Field>
      {form.id && <GalleryEditor speciesId={form.id} name={form.common_name} />}
      <ImageField
        label="Mapa de ocorrência"
        value={form.distribution_map_url}
        onChange={(distribution_map_url) => onChange({ distribution_map_url })}
        fileName={`${form.common_name}-mapa`}
        maxDimension={800}
        onError={onError}
      />
      <Field label="Legenda do mapa">
        <textarea {...text('distribution_map_caption')} />
      </Field>

      <Field label="Descrição">
        <textarea {...text('description')} />
      </Field>
      <Field label="Características de identificação">
        <textarea {...text('identification_features')} />
      </Field>
      <Field label="Habitat">
        <textarea {...text('habitat')} />
      </Field>
      <Field label="Regiões de ocorrência (separadas por vírgula) *">
        <input {...text('occurrence_regions')} placeholder="Paraíba, Caatinga" />
        <p className="field hint">
          Inclua sempre <strong>Paraíba</strong> (e o bioma, ex.: Caatinga, Mata Atlântica). Sem
          isso, a espécie fica cadastrada mas não aparece no catálogo público nem no formulário de
          registro.
        </p>
      </Field>
      <Field label="Referências (uma por linha)">
        <textarea
          {...text('references_list')}
          placeholder={'Fonte confiável 1\nFonte confiável 2'}
        />
      </Field>
      <div className="field">
        <label className="check-label">
          <input
            type="checkbox"
            checked={form.active}
            onChange={(e) => onChange({ active: e.target.checked })}
          />
          Espécie ativa (visível no catálogo)
        </label>
      </div>

      {error && <p className="error-text">{error}</p>}
      <button className="btn btn-primary rounded-full" onClick={onSave} disabled={saving}>
        {saving ? 'Salvando…' : 'Salvar espécie'}
      </button>
    </div>
  )
}
