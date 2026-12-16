import type { AnimalCondition, Behavior, SightingStatus } from './types'

export interface Option<T> {
  value: T
  label: string
}

/** Converte uma lista de valores (com rótulos opcionais) para as opções de `ChoiceChips`. */
export function toOptions(values: string[], labels?: Record<string, string>): Option<string>[] {
  return values.map((value) => ({ value, label: labels?.[value] ?? value }))
}

export const LOCATION_TYPES = [
  'Urbano',
  'Quintal/Casa',
  'Rural',
  'Mata/Floresta',
  'Área agrícola',
  'Beira de rio/açude',
  'Outro',
]

export const VEGETATION_TYPES = [
  'Mata Atlântica',
  'Caatinga',
  'Brejo de altitude',
  'Área urbana',
  'Área agrícola/rural',
  'Restinga/litoral',
  'Outro',
]

export const SEASONS = ['Verão', 'Outono', 'Inverno', 'Primavera']
export const WEATHER_CONDITIONS = [
  'Ensolarado',
  'Nublado',
  'Chuvoso',
  'Após chuva',
  'Seco/estiagem',
  'Outro',
]
export const DAY_PERIODS = ['Manhã', 'Tarde', 'Noite', 'Madrugada']

export const ANIMAL_CONDITIONS: AnimalCondition[] = [
  'vivo',
  'ferido',
  'morto',
  'aparentemente_saudavel',
  'nao_avaliado',
]
export const BEHAVIORS: Behavior[] = [
  'parado',
  'fugindo',
  'defensivo',
  'escondido',
  'agressivo',
  'outro',
]

/** Status em que o autor ainda pode editar o próprio registro. */
export const EDITABLE_STATUSES: SightingStatus[] = ['aguardando_revisao', 'correcao_solicitada']
