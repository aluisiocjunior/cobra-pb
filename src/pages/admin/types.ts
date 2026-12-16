import type { SightingStatus } from '../../lib/types'
import type { AnimalCondition, Behavior } from '../../lib/types'

export const PND: SightingStatus[] = [
  'aguardando_revisao',
  'em_revisao',
  'correcao_solicitada',
  'revisao_especialista',
]

export interface SightingPhotoRow {
  id: string
  url: string
  media_type: 'foto' | 'video' | 'anexo'
  is_primary: boolean
  order_index: number
}
export interface Item {
  id: string
  status: SightingStatus
  municipio: string | null
  localidade: string | null
  local_especifico: string | null
  latitude: number | null
  longitude: number | null
  gps_accuracy_m: number | null
  observation_date: string | null
  observation_time: string | null
  animal_condition: AnimalCondition | null
  behavior: Behavior | null
  notes: string | null
  reported_name: string | null
  dont_know_species: boolean
  confirmed_species_id: string | null
  suggested_species_id: string | null
  suggested: { common_name: string; scientific_name: string; venomous: boolean } | null
  confirmed: { common_name: string; scientific_name: string; venomous: boolean } | null
  author: { full_name: string; phone: string | null } | null
  sighting_photos: SightingPhotoRow[]
  /** Preenchido na lixeira: quem removeu e quando. */
  removed?: { name: string; at: string }
}
