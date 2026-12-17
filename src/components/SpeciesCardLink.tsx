import { Link } from 'react-router-dom'
import { speciesThumb } from '../lib/images'
import type { SpeciesCard } from '../lib/queries'
import SpeciesStamp from './SpeciesStamp'

/** Cartão de espécie (foto, nomes e selo) que abre a página da espécie. */
export default function SpeciesCardLink({ species }: { species: SpeciesCard }) {
  return (
    <Link to={`/explorar/especie/${species.id}`} className="species-card">
      <div className="thumb">
        {species.image_url && (
          <img
            src={speciesThumb(species.image_url) ?? undefined}
            alt={species.common_name}
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
      <div className="body">
        <div className="common">{species.common_name}</div>
        <div className="sci">{species.scientific_name}</div>
        <SpeciesStamp venomous={species.venomous} confirmed size="sm" />
      </div>
    </Link>
  )
}
