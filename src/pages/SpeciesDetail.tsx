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

export default function SpeciesDetail() {
  const { id = '' } = useParams()
  const { data, loading } = useFetch(() => fetchSpeciesPage(id), id)
  const species = data?.species ?? null
  const photos = data?.photos ?? []
  const muns = data?.municipios ?? []
  if (loading) return <p className="center-note">Carregando…</p>
  if (!species) return <p className="center-note">Espécie não encontrada.</p>
  const backStyle: React.CSSProperties = {
    position: 'absolute',
    top: 12,
    left: 12,
    background: 'rgba(255,255,255,0.92)',
    borderRadius: '999px',
    padding: '0.3rem 0.8rem',
    fontSize: '0.78rem',
    fontWeight: 700,
    textDecoration: 'none',
    color: 'var(--preto)',
    border: '1px solid var(--cinza-linha)',
  }
  return (
    <div>
      <div style={{ position: 'relative' }}>
        <div style={{ aspectRatio: '4/3', background: 'var(--cinza-linha)', overflow: 'hidden' }}>
          {species.image_url && (
            <img src={species.image_url} alt={species.common_name} className="cover" />
          )}
        </div>
        {species.photo_credit && <p className="photo-credit">Foto: {species.photo_credit}</p>}
        <Link to="/explorar" style={backStyle}>
          ← Catálogo
        </Link>
      </div>
      <div className="page">
        <SpeciesStamp venomous={species.venomous} confirmed />
        <h1 className="mt-sm">{species.common_name}</h1>
        <p style={{ fontStyle: 'italic', color: 'var(--cinza-fraco)', marginTop: '-0.4rem' }}>
          {species.scientific_name}
          {species.family ? ` · ${species.family}` : ''}
        </p>
        {photos.length > 0 && (
          <div className="photo-grid mb-lg">
            {photos.map((p) => (
              <div className="photo-tile" key={p.id}>
                <img src={p.url} alt={species.common_name} />
                {p.credit && <span className="photo-credit">Foto: {p.credit}</span>}
              </div>
            ))}
          </div>
        )}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '0.6rem',
            marginBottom: '1.2rem',
          }}
        >
          <div className="card stat-card">
            <div className="stat-number">{data?.recordCount ?? 0}</div>
            <div className="stat-label">REGISTROS</div>
          </div>
          <div className="card stat-card">
            <div className="stat-number">{muns.length}</div>
            <div className="stat-label">MUNICÍPIOS</div>
          </div>
        </div>
        {species.description && <S t="Sobre">{species.description}</S>}
        {species.identification_features && (
          <S t="Identificação">{species.identification_features}</S>
        )}
        {species.habitat && <S t="Habitat">{species.habitat}</S>}
        {species.occurrence_regions?.length > 0 && (
          <S t="Regiões na Paraíba">{species.occurrence_regions.join(', ')}</S>
        )}
        {species.distribution_map_url && (
          <S t="Mapa de ocorrência">
            <figure className="figure">
              <img
                src={species.distribution_map_url}
                alt={`Mapa de ocorrência de ${species.common_name} na Paraíba`}
                loading="lazy"
              />
              <figcaption>
                Em azul, os municípios da Paraíba onde a espécie já foi registrada (guia técnico).
              </figcaption>
            </figure>
          </S>
        )}
        {muns.length > 0 && <S t="Municípios com registro">{muns.join(', ')}</S>}
        {species.references_list?.length > 0 && (
          <S t="Referências">
            <ul style={{ paddingLeft: '1.1rem', margin: 0 }}>
              {species.references_list.map((r, i) => (
                <li key={i} style={{ fontSize: '0.85rem' }}>
                  {r}
                </li>
              ))}
            </ul>
          </S>
        )}
      </div>
    </div>
  )
}
function S({ t, children }: { t: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: '1.1rem' }}>
      <h3 className="micro-label">{t}</h3>
      <div style={{ fontSize: '0.92rem' }}>{children}</div>
    </div>
  )
}
