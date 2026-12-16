import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import type { Species, SpeciesPhoto } from '../lib/types'
import { useFetch } from '../lib/useFetch'
import SpeciesStamp from '../components/SpeciesStamp'

interface SpeciesPage {
  species: Species | null
  photos: SpeciesPhoto[]
  municipios: string[]
  recordCount: number
}

async function fetchSpeciesPage(id: string): Promise<SpeciesPage> {
  const [species, photos, records] = await Promise.all([
    supabase.from('species').select('*').eq('id', id).maybeSingle(),
    supabase.from('species_photos').select('*').eq('species_id', id).order('order_index'),
    supabase.from('sightings_public').select('municipio').eq('confirmed_species_id', id),
  ])
  const rows = records.data ?? []
  return {
    species: species.data as Species | null,
    photos: (photos.data as SpeciesPhoto[]) ?? [],
    municipios: [...new Set(rows.map((r) => r.municipio).filter((m): m is string => !!m))],
    recordCount: rows.length,
  }
}

/** Seção com título (usada apenas para dados próprios do app e campos do catálogo). */
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="species-section">
      <h3 className="micro-label">{title}</h3>
      <div className="text-base">{children}</div>
    </div>
  )
}

export default function SpeciesDetail() {
  const { id = '' } = useParams()
  const { data, loading } = useFetch(() => fetchSpeciesPage(id), id)
  const species = data?.species ?? null
  const photos = data?.photos ?? []
  const municipios = data?.municipios ?? []
  if (loading) return <p className="center-note">Carregando…</p>
  if (!species) return <p className="center-note">Espécie não encontrada.</p>

  return (
    <div>
      <div className="species-hero">
        <div className="species-hero-photo">
          {species.image_url && (
            <img src={species.image_url} alt={species.common_name} className="cover" />
          )}
        </div>
        {species.photo_caption && <p className="photo-caption">{species.photo_caption}</p>}
        <Link to="/explorar" className="back-pill">
          ← Catálogo
        </Link>
      </div>
      <div className="page">
        <SpeciesStamp venomous={species.venomous} confirmed />
        <h1 className="mt-sm">{species.common_name}</h1>
        <p className="species-scientific">
          {species.scientific_name}
          {species.family ? ` · ${species.family}` : ''}
        </p>

        {species.description && (
          <p className="prose-text species-description">{species.description}</p>
        )}

        {photos.length > 0 && (
          <div className="stack mb-lg">
            {photos.map((photo) => (
              <figure className="figure" key={photo.id}>
                <img src={photo.url} alt={species.common_name} loading="lazy" />
                {photo.caption && <figcaption>{photo.caption}</figcaption>}
              </figure>
            ))}
          </div>
        )}

        {species.distribution_map_url && (
          <figure className="figure mb-lg">
            <img
              src={species.distribution_map_url}
              alt={`Mapa de ocorrência de ${species.common_name} na Paraíba`}
              loading="lazy"
            />
            {species.distribution_map_caption && (
              <figcaption>{species.distribution_map_caption}</figcaption>
            )}
          </figure>
        )}

        {species.identification_features && (
          <Section title="Identificação">{species.identification_features}</Section>
        )}
        {species.habitat && <Section title="Habitat">{species.habitat}</Section>}

        <div className="grid-2 mb-lg">
          <div className="card stat-card">
            <div className="stat-number">{data?.recordCount ?? 0}</div>
            <div className="stat-label">REGISTROS</div>
          </div>
          <div className="card stat-card">
            <div className="stat-number">{municipios.length}</div>
            <div className="stat-label">MUNICÍPIOS</div>
          </div>
        </div>
        {municipios.length > 0 && (
          <Section title="Municípios com registro">{municipios.join(', ')}</Section>
        )}

        {species.references_list?.length > 0 && (
          <Section title="Referência">
            <ul className="species-references">
              {species.references_list.map((reference) => (
                <li key={reference}>{reference}</li>
              ))}
            </ul>
          </Section>
        )}
      </div>
    </div>
  )
}
