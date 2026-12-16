import type { Species } from '../../lib/types'

/** Estado do formulário de espécie: campos de lista viram texto para edição. */
export interface SpeciesFormState {
  id: string | null
  common_name: string
  scientific_name: string
  family: string
  genus: string
  venomous: boolean
  image_url: string
  photo_credit: string
  distribution_map_url: string
  description: string
  identification_features: string
  habitat: string
  occurrence_regions: string
  references_list: string
  active: boolean
}

export const EMPTY_SPECIES_FORM: SpeciesFormState = {
  id: null,
  common_name: '',
  scientific_name: '',
  family: '',
  genus: '',
  venomous: false,
  image_url: '',
  photo_credit: '',
  distribution_map_url: '',
  description: '',
  identification_features: '',
  habitat: '',
  occurrence_regions: '',
  references_list: '',
  active: true,
}

export function formFromSpecies(s: Species): SpeciesFormState {
  return {
    id: s.id,
    common_name: s.common_name,
    scientific_name: s.scientific_name,
    family: s.family ?? '',
    genus: s.genus ?? '',
    venomous: s.venomous,
    image_url: s.image_url ?? '',
    photo_credit: s.photo_credit ?? '',
    distribution_map_url: s.distribution_map_url ?? '',
    description: s.description ?? '',
    identification_features: s.identification_features ?? '',
    habitat: s.habitat ?? '',
    occurrence_regions: (s.occurrence_regions ?? []).join(', '),
    references_list: (s.references_list ?? []).join('\n'),
    active: s.active,
  }
}

const orNull = (value: string) => value.trim() || null
const splitList = (value: string, separator: string) =>
  value
    .split(separator)
    .map((item) => item.trim())
    .filter(Boolean)

export function speciesPayload(form: SpeciesFormState) {
  return {
    common_name: form.common_name.trim(),
    scientific_name: form.scientific_name.trim(),
    family: orNull(form.family),
    genus: orNull(form.genus),
    venomous: form.venomous,
    image_url: orNull(form.image_url),
    photo_credit: orNull(form.photo_credit),
    distribution_map_url: orNull(form.distribution_map_url),
    description: orNull(form.description),
    identification_features: orNull(form.identification_features),
    habitat: orNull(form.habitat),
    occurrence_regions: splitList(form.occurrence_regions, ','),
    references_list: splitList(form.references_list, '\n'),
    active: form.active,
  }
}
