import type { ReactNode } from 'react'
import { CircleHelp } from 'lucide-react'
import ChoiceChips from '../../components/ChoiceChips'
import Field from '../../components/Field'
import LocationPicker from '../../components/LocationPicker'
import PhotoUploader, { type PendingMedia } from '../../components/PhotoUploader'
import {
  ANIMAL_CONDITIONS,
  BEHAVIORS,
  DAY_PERIODS,
  LOCATION_TYPES,
  SEASONS,
  VEGETATION_TYPES,
  WEATHER_CONDITIONS,
  toOptions,
} from '../../lib/options'
import { ANIMAL_CONDITION_LABELS, BEHAVIOR_LABELS } from '../../lib/types'
import type { AnimalCondition, Behavior } from '../../lib/types'
import type { SpeciesOption } from '../../lib/queries'
import { today, type SightingForm } from './form'

interface StepProps {
  form: SightingForm
  onChange: (patch: Partial<SightingForm>) => void
}

/** Chips de seleção única que permitem desmarcar (valor vazio). */
function Chips({
  values,
  labels,
  value,
  onChange,
}: {
  values: string[]
  labels?: Record<string, string>
  value: string
  onChange: (value: string) => void
}) {
  return (
    <ChoiceChips
      options={toOptions(values, labels)}
      value={value}
      onChange={onChange}
      emptyValue=""
    />
  )
}

/** Campos opcionais recolhidos, para não alongar o formulário. */
function OptionalDetails({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="optional-details">
      <summary>{title}</summary>
      {children}
    </details>
  )
}

export function MediaStep({
  media,
  onChange,
}: {
  media: PendingMedia[]
  onChange: (media: PendingMedia[]) => void
}) {
  return (
    <>
      <Field label="Fotos e vídeos">
        <PhotoUploader items={media} onChange={onChange} />
      </Field>
      <p className="hint">
        <CircleHelp size={12} className="icon-inline" /> Fotos ajudam os especialistas a confirmar a
        espécie. Tire-as só se for seguro e sem se aproximar do animal.
      </p>
    </>
  )
}

export function PlaceStep({ form, onChange, municipios }: StepProps & { municipios: string[] }) {
  return (
    <>
      <Field label="Município *">
        <select
          className="input"
          value={form.municipio}
          onChange={(e) => onChange({ municipio: e.target.value })}
        >
          <option value="">Selecione o município…</option>
          {municipios.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Localização no mapa *">
        <LocationPicker
          latitude={form.latitude}
          longitude={form.longitude}
          accuracy={form.accuracyM}
          onChange={(latitude, longitude, accuracyM) =>
            onChange({ latitude, longitude, accuracyM })
          }
        />
      </Field>
      <div className="grid-2">
        <Field label="Data *">
          <input
            type="date"
            className="input"
            value={form.date}
            max={today()}
            onChange={(e) => onChange({ date: e.target.value })}
          />
        </Field>
        <Field label="Horário">
          <input
            type="time"
            className="input"
            value={form.time}
            onChange={(e) => onChange({ time: e.target.value })}
          />
        </Field>
      </div>
      <OptionalDetails title="Mais detalhes do local (opcional)">
        <Field label="Localidade">
          <input
            className="input"
            value={form.localidade}
            onChange={(e) => onChange({ localidade: e.target.value })}
          />
        </Field>
        <Field label="Local específico">
          <input
            className="input"
            value={form.specificPlace}
            onChange={(e) => onChange({ specificPlace: e.target.value })}
          />
        </Field>
        <Field label="Tipo de ambiente">
          <Chips
            values={LOCATION_TYPES}
            value={form.locationType}
            onChange={(locationType) => onChange({ locationType })}
          />
        </Field>
      </OptionalDetails>
    </>
  )
}

export function AnimalStep({ form, onChange, species }: StepProps & { species: SpeciesOption[] }) {
  return (
    <>
      <Field label="Espécie sugerida">
        <select
          className="input"
          value={form.suggestedSpeciesId}
          disabled={form.unknownSpecies}
          onChange={(e) => onChange({ suggestedSpeciesId: e.target.value })}
        >
          <option value="">Selecione, se souber…</option>
          {species.map((s) => (
            <option key={s.id} value={s.id}>
              {s.common_name} ({s.scientific_name})
            </option>
          ))}
        </select>
        <p className="hint">
          <CircleHelp size={12} className="icon-inline" /> Sugestão apenas: a identificação oficial
          é feita por moderadores e especialistas.
        </p>
      </Field>
      <div className="field">
        <label className="check-label">
          <input
            type="checkbox"
            checked={form.unknownSpecies}
            onChange={(e) =>
              onChange({
                unknownSpecies: e.target.checked,
                suggestedSpeciesId: e.target.checked ? '' : form.suggestedSpeciesId,
              })
            }
          />
          Não sei identificar
        </label>
      </div>
      {form.unknownSpecies && (
        <Field label="Descreva o que você viu">
          <input
            className="input"
            value={form.description}
            onChange={(e) => onChange({ description: e.target.value })}
            placeholder="Ex.: cobra marrom com listras"
          />
        </Field>
      )}
      <OptionalDetails title="Estado do animal (opcional)">
        <Field label="Condição do animal">
          <Chips
            values={ANIMAL_CONDITIONS}
            labels={ANIMAL_CONDITION_LABELS}
            value={form.condition}
            onChange={(condition) => onChange({ condition: condition as AnimalCondition | '' })}
          />
        </Field>
        <Field label="Comportamento">
          <Chips
            values={BEHAVIORS}
            labels={BEHAVIOR_LABELS}
            value={form.behavior}
            onChange={(behavior) => onChange({ behavior: behavior as Behavior | '' })}
          />
        </Field>
      </OptionalDetails>
    </>
  )
}

export function ReviewStep({
  form,
  onChange,
  speciesName,
  mediaCount,
  error,
}: StepProps & { speciesName: string; mediaCount: number; error: string | null }) {
  return (
    <>
      <div className="banner banner-info review-summary">
        Município: <strong>{form.municipio || '—'}</strong> · Data: <strong>{form.date}</strong>
        <br />
        Espécie: <strong>{form.unknownSpecies ? 'Não identificada' : speciesName || '—'}</strong>
        <br />
        Mídia: <strong>{mediaCount}</strong> arquivo(s)
      </div>
      <Field label="Observações">
        <textarea
          className="input"
          value={form.notes}
          onChange={(e) => onChange({ notes: e.target.value })}
          placeholder="Informações adicionais…"
        />
      </Field>
      <OptionalDetails title="Ambiente e clima (opcional)">
        <Field label="Vegetação">
          <Chips
            values={VEGETATION_TYPES}
            value={form.vegetation}
            onChange={(vegetation) => onChange({ vegetation })}
          />
        </Field>
        <Field label="Estação">
          <Chips values={SEASONS} value={form.season} onChange={(season) => onChange({ season })} />
        </Field>
        <Field label="Clima">
          <Chips
            values={WEATHER_CONDITIONS}
            value={form.weather}
            onChange={(weather) => onChange({ weather })}
          />
        </Field>
        <Field label="Período">
          <Chips
            values={DAY_PERIODS}
            value={form.dayPeriod}
            onChange={(dayPeriod) => onChange({ dayPeriod })}
          />
        </Field>
      </OptionalDetails>
      <div className="field">
        <label className="check-label">
          <input
            type="checkbox"
            checked={form.shareContact}
            onChange={(e) => onChange({ shareContact: e.target.checked })}
          />
          Permitir contato
        </label>
      </div>
      {error && <p className="error-text">{error}</p>}
    </>
  )
}
