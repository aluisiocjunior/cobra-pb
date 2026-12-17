import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react'
import { fetchMunicipioNames, fetchSpeciesOptions } from '../../lib/queries'
import { useFetch } from '../../lib/useFetch'
import { useAuth } from '../../context/useAuth'
import type { PendingMedia } from '../../components/PhotoUploader'
import { STEPS, missingForStep, type SightingForm } from './form'
import { saveSighting } from './saveSighting'
import { AnimalStep, MediaStep, PlaceStep, ReviewStep } from './steps'

interface Props {
  initialForm: SightingForm
  initialMedia: PendingMedia[]
  /** Mídias já gravadas (id -> URL), usadas para detectar remoções na edição. */
  existingMedia: Record<string, string>
  editId?: string
  editingOthers: boolean
}

/** Formulário em etapas para criar ou editar um avistamento. */
export default function Wizard({
  initialForm,
  initialMedia,
  existingMedia,
  editId,
  editingOthers,
}: Props) {
  const { session } = useAuth()
  const navigate = useNavigate()
  const isEdit = !!editId
  const { data: species = [] } = useFetch(fetchSpeciesOptions, 'species-options')
  const { data: municipios = [] } = useFetch(fetchMunicipioNames, 'municipios')

  const [step, setStep] = useState(0)
  const [form, setForm] = useState(initialForm)
  const [media, setMedia] = useState(initialMedia)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  const update = (patch: Partial<SightingForm>) => setForm((current) => ({ ...current, ...patch }))
  const suggestedName = species.find((s) => s.id === form.suggestedSpeciesId)?.common_name ?? ''
  const isLast = step === STEPS.length - 1
  const missing = missingForStep(step, form)

  async function submit() {
    if (!session) return
    setSubmitting(true)
    setError(null)
    try {
      await saveSighting({
        userId: session.user.id,
        form,
        suggestedName,
        media,
        editId,
        editingOthers,
        existingMedia,
      })
      setDone(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível enviar. Tente novamente.')
    } finally {
      setSubmitting(false)
    }
  }

  if (done) {
    return (
      <div className="page result-page">
        <CheckCircle2 size={52} className="result-icon" />
        <h1>{isEdit ? 'Atualizado!' : 'Enviado!'}</h1>
        <p>
          {isEdit ? (
            'Alterações salvas.'
          ) : (
            <>
              Aguardando <strong>revisão</strong>.
            </>
          )}
        </p>
        <div className="result-actions">
          <button
            className="btn btn-primary rounded-full"
            onClick={() => navigate(editingOthers ? '/admin' : '/perfil?tab=meus-registros')}
          >
            {editingOthers ? 'Voltar para administração' : 'Ver meus avistamentos'}
          </button>
          {!isEdit && (
            <button
              className="btn btn-outline rounded-full"
              onClick={() => window.location.reload()}
            >
              Registrar outro
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="wizard-header">
        <div className="stepper">
          {STEPS.map((name, i) => (
            <div key={name} className={`dot ${i < step ? 'done' : i === step ? 'current' : ''}`} />
          ))}
        </div>
        <p className="wizard-progress">
          Etapa {step + 1} de {STEPS.length} · {STEPS[step]}
          {editingOthers && ' · Editando como administrador'}
        </p>
      </div>
      <div className="page">
        {step === 0 && <MediaStep media={media} onChange={setMedia} />}
        {step === 1 && <PlaceStep form={form} onChange={update} municipios={municipios} />}
        {step === 2 && <AnimalStep form={form} onChange={update} species={species} />}
        {step === 3 && (
          <ReviewStep
            form={form}
            onChange={update}
            speciesName={suggestedName}
            mediaCount={media.length}
            error={error}
          />
        )}
        {missing && <p className="hint wizard-missing">{missing}</p>}
        <div className="wizard-nav">
          {step > 0 && (
            <button
              className="btn btn-outline rounded-full"
              onClick={() => setStep((s) => s - 1)}
              disabled={submitting}
            >
              <ChevronLeft size={16} /> Voltar
            </button>
          )}
          {isLast ? (
            <button
              className="btn btn-vermelho rounded-full"
              onClick={submit}
              disabled={submitting}
            >
              {submitting ? 'Salvando…' : isEdit ? 'Salvar' : 'Enviar registro'}
            </button>
          ) : (
            <button
              className="btn btn-primary rounded-full"
              onClick={() => setStep((s) => s + 1)}
              disabled={missing !== null}
            >
              Avançar <ChevronRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
