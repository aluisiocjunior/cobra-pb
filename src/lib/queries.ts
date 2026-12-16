import { supabase } from './supabase'
import { useFetch } from './useFetch'
import type { SightingPublic, Species, Stats } from './types'

/** Espécies só entram no catálogo público se ocorrem na Paraíba. */
const CATALOG_REGIONS = ['Paraíba', 'Caatinga']

/** Colunas mínimas para listas de registros (evita trazer notas, clima e demais campos). */
const SIGHTING_SUMMARY_COLUMNS =
  'id,municipio,localidade,observation_date,observation_time,primary_photo_url,species_display_name,' +
  'reported_name,venomous_display,identification_confirmed,confirmed_species_id,' +
  'suggested_species_id,author_name,created_at'

export type SightingSummary = Pick<
  SightingPublic,
  | 'id'
  | 'municipio'
  | 'localidade'
  | 'observation_date'
  | 'observation_time'
  | 'primary_photo_url'
  | 'species_display_name'
  | 'reported_name'
  | 'venomous_display'
  | 'identification_confirmed'
  | 'confirmed_species_id'
  | 'suggested_species_id'
  | 'author_name'
  | 'created_at'
>

const SIGHTING_MAP_COLUMNS =
  'id,latitude,longitude,municipio,observation_date,vegetation_type,season,' +
  'confirmed_species_id,suggested_species_id,species_display_name,reported_name,' +
  'venomous_display,identification_confirmed,primary_photo_url'

export type SightingMapPoint = Pick<
  SightingPublic,
  | 'id'
  | 'latitude'
  | 'longitude'
  | 'municipio'
  | 'observation_date'
  | 'vegetation_type'
  | 'season'
  | 'confirmed_species_id'
  | 'suggested_species_id'
  | 'species_display_name'
  | 'reported_name'
  | 'venomous_display'
  | 'identification_confirmed'
  | 'primary_photo_url'
>

export type SpeciesCard = Pick<
  Species,
  'id' | 'common_name' | 'scientific_name' | 'venomous' | 'image_url'
>

export async function fetchRecentSightings(limit: number): Promise<SightingSummary[]> {
  const { data } = await supabase
    .from('sightings_public')
    .select(SIGHTING_SUMMARY_COLUMNS)
    .order('created_at', { ascending: false })
    .limit(limit)
  return (data as unknown as SightingSummary[]) ?? []
}

export async function fetchMapSightings(): Promise<SightingMapPoint[]> {
  const { data } = await supabase
    .from('sightings_public')
    .select(SIGHTING_MAP_COLUMNS)
    .not('latitude', 'is', null)
  return (data as unknown as SightingMapPoint[]) ?? []
}

export async function fetchStats(): Promise<Stats | null> {
  const { data } = await supabase.from('stats').select('*').maybeSingle()
  return data as Stats | null
}

export async function fetchCatalog(): Promise<SpeciesCard[]> {
  const { data } = await supabase
    .from('species')
    .select('id,common_name,scientific_name,venomous,image_url')
    .eq('active', true)
    .overlaps('occurrence_regions', CATALOG_REGIONS)
    .order('common_name')
  return data ?? []
}

/** Texto editável de uma página (O que fazer, Primeiros socorros); usa `fallback` até carregar. */
export function usePageContent(key: string, fallback: string): string {
  const { data } = useFetch(async () => {
    const { data } = await supabase
      .from('page_content')
      .select('content')
      .eq('key', key)
      .maybeSingle()
    return data?.content?.trim() || null
  }, `page:${key}`)
  return data ?? fallback
}

export type SpeciesOption = Pick<Species, 'id' | 'common_name' | 'scientific_name' | 'venomous'>

/** Espécies ativas para os seletores de identificação. */
export async function fetchSpeciesOptions(): Promise<SpeciesOption[]> {
  const { data } = await supabase
    .from('species')
    .select('id,common_name,scientific_name,venomous')
    .eq('active', true)
    .overlaps('occurrence_regions', CATALOG_REGIONS)
    .order('common_name')
  return data ?? []
}

export async function fetchMunicipioNames(): Promise<string[]> {
  const { data } = await supabase.from('municipios_pb').select('nome').order('nome')
  return (data ?? []).map((m) => m.nome)
}
