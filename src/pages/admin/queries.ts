import { supabase } from '../../lib/supabase'
import { PND, type Item } from './types'

export const REVIEW_SELECT = `
  id,status,municipio,localidade,local_especifico,latitude,longitude,gps_accuracy_m,
  observation_date,observation_time,animal_condition,behavior,
  notes,reported_name,dont_know_species,confirmed_species_id,suggested_species_id,
  suggested:species!sightings_species_id_fkey(common_name,scientific_name,venomous),
  confirmed:species!sightings_confirmed_species_id_fkey(common_name,scientific_name,venomous),
  author:profiles!sightings_user_id_fkey(full_name,phone),
  sighting_photos(id,url,media_type,is_primary,order_index)
`

/** Registros para moderação: fila pendente (mais antigos primeiro) ou já aprovados. */
export async function fetchReviewItems(
  scope: 'pendentes' | 'aprovados',
  limit = 500,
): Promise<Item[]> {
  const base = supabase.from('sightings').select(REVIEW_SELECT).is('deleted_at', null)
  const { data } =
    scope === 'pendentes'
      ? await base.in('status', PND).order('created_at', { ascending: true })
      : await base.eq('status', 'aprovado').order('created_at', { ascending: false }).limit(limit)
  return (data as unknown as Item[]) ?? []
}
