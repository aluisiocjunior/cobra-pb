import type { AnimalCondition, Behavior, SightingStatus } from '../../lib/types'

export const STEPS = ['Foto', 'Local', 'Animal', 'Revisão']

/** Valores do formulário de avistamento (cada campo de texto usa '' quando vazio). */
export interface SightingForm {
  suggestedSpeciesId: string
  unknownSpecies: boolean
  description: string
  municipio: string
  localidade: string
  specificPlace: string
  locationType: string
  latitude: number | null
  longitude: number | null
  accuracyM: number | null
  date: string
  time: string
  vegetation: string
  season: string
  weather: string
  dayPeriod: string
  condition: AnimalCondition | ''
  behavior: Behavior | ''
  notes: string
  shareContact: boolean
}

/** Linha da tabela `sightings` (apenas as colunas usadas na edição). */
export interface SightingRecord {
  user_id: string
  status: SightingStatus
  suggested_species_id: string | null
  dont_know_species: boolean | null
  reported_name: string | null
  municipio: string | null
  localidade: string | null
  local_especifico: string | null
  location_type: string | null
  latitude: number | null
  longitude: number | null
  gps_accuracy_m: number | null
  observation_date: string | null
  observation_time: string | null
  vegetation_type: string | null
  season: string | null
  weather_condition: string | null
  day_period: string | null
  animal_condition: AnimalCondition | null
  behavior: Behavior | null
  notes: string | null
  share_contact: boolean | null
}

export const today = () => new Date().toISOString().slice(0, 10)
const nowTime = () => new Date().toTimeString().slice(0, 5)

export function emptyForm(shareContact: boolean): SightingForm {
  return {
    suggestedSpeciesId: '',
    unknownSpecies: false,
    description: '',
    municipio: '',
    localidade: '',
    specificPlace: '',
    locationType: '',
    latitude: null,
    longitude: null,
    accuracyM: null,
    date: today(),
    time: nowTime(),
    vegetation: '',
    season: '',
    weather: '',
    dayPeriod: '',
    condition: '',
    behavior: '',
    notes: '',
    shareContact,
  }
}

export function formFromRecord(rec: SightingRecord): SightingForm {
  return {
    suggestedSpeciesId: rec.suggested_species_id ?? '',
    unknownSpecies: rec.dont_know_species ?? false,
    description: rec.dont_know_species ? (rec.reported_name ?? '') : '',
    municipio: rec.municipio ?? '',
    localidade: rec.localidade ?? '',
    specificPlace: rec.local_especifico ?? '',
    locationType: rec.location_type ?? '',
    latitude: rec.latitude,
    longitude: rec.longitude,
    accuracyM: rec.gps_accuracy_m,
    date: rec.observation_date ?? today(),
    time: rec.observation_time ?? nowTime(),
    vegetation: rec.vegetation_type ?? '',
    season: rec.season ?? '',
    weather: rec.weather_condition ?? '',
    dayPeriod: rec.day_period ?? '',
    condition: rec.animal_condition ?? '',
    behavior: rec.behavior ?? '',
    notes: rec.notes ?? '',
    shareContact: rec.share_contact ?? false,
  }
}

/** Colunas gravadas em `sightings` a partir do formulário. */
export function sightingPayload(form: SightingForm, suggestedName: string, hasVideo: boolean) {
  return {
    suggested_species_id: form.unknownSpecies ? null : form.suggestedSpeciesId || null,
    dont_know_species: form.unknownSpecies,
    reported_name: form.unknownSpecies ? form.description.trim() : suggestedName,
    municipio: form.municipio.trim(),
    localidade: form.localidade.trim() || null,
    local_especifico: form.specificPlace.trim() || null,
    location_type: form.locationType || null,
    latitude: form.latitude,
    longitude: form.longitude,
    gps_accuracy_m: form.accuracyM,
    observation_date: form.date,
    observation_time: form.time,
    vegetation_type: form.vegetation || null,
    season: form.season || null,
    weather_condition: form.weather || null,
    day_period: form.dayPeriod || null,
    animal_condition: form.condition || null,
    behavior: form.behavior || null,
    notes: form.notes.trim() || null,
    share_contact: form.shareContact,
    has_video: hasVideo,
  }
}

/** O que falta para avançar na etapa, ou null quando já pode avançar. */
export function missingForStep(step: number, form: SightingForm): string | null {
  if (step === 1) {
    if (!form.municipio.trim()) return 'Selecione o município.'
    if (form.latitude == null || form.longitude == null) {
      return 'Marque o local no mapa ou use o GPS do aparelho.'
    }
    if (!form.date) return 'Informe a data do avistamento.'
  }
  if (step === 2 && !form.unknownSpecies && !form.suggestedSpeciesId) {
    return 'Escolha a espécie ou marque "Não sei identificar".'
  }
  return null
}
