import { Link } from 'react-router-dom'
import { MapPin, Clock, User as UserIcon, Paperclip, ExternalLink } from 'lucide-react'
import { STATUS_LABELS, ANIMAL_CONDITION_LABELS, BEHAVIOR_LABELS } from '../../lib/types'
import SpeciesStamp from '../../components/SpeciesStamp'
import { type Item } from './types'

export default function SightingCard({ it, footer }: { it: Item; footer: React.ReactNode }) {
  const venomousDisplay = it.confirmed?.venomous ?? it.suggested?.venomous ?? null
  const identificationConfirmed = !!it.confirmed_species_id
  const photos = [...(it.sighting_photos ?? [])].sort(
    (a, b) => (b.is_primary ? 1 : 0) - (a.is_primary ? 1 : 0) || a.order_index - b.order_index,
  )
  const localParts = [it.localidade, it.local_especifico].filter(Boolean).join(' · ')
  const mapsUrl =
    it.latitude != null && it.longitude != null
      ? `https://www.google.com/maps?q=${it.latitude},${it.longitude}`
      : null
  return (
    <div className="card">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '0.5rem',
          gap: '0.6rem',
        }}
      >
        <strong style={{ fontSize: '0.95rem' }}>
          {it.dont_know_species
            ? it.reported_name || 'Não identificada'
            : it.suggested?.common_name}
        </strong>
        <span
          className="status-tag"
          style={{ background: 'var(--amarelo-bg)', color: 'var(--amarelo-alerta)', flexShrink: 0 }}
        >
          {STATUS_LABELS[it.status]}
        </span>
      </div>

      <div style={{ marginBottom: '0.7rem' }}>
        <SpeciesStamp venomous={venomousDisplay} confirmed={identificationConfirmed} />
      </div>

      <div style={{ fontSize: '0.82rem', marginBottom: '0.6rem' }}>
        <div>
          <span style={{ color: 'var(--cinza-fraco)' }}>Espécie sugerida: </span>
          <strong>
            {it.dont_know_species
              ? 'não informada'
              : `${it.suggested?.common_name ?? '—'} (${it.suggested?.scientific_name ?? '—'})`}
          </strong>
        </div>
        {it.confirmed && (
          <div>
            <span style={{ color: 'var(--cinza-fraco)' }}>Espécie confirmada: </span>
            <strong style={{ color: 'var(--verde-seguro)' }}>
              {it.confirmed.common_name} ({it.confirmed.scientific_name})
            </strong>
          </div>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          fontSize: '0.82rem',
          marginBottom: '0.3rem',
        }}
      >
        <UserIcon size={13} color="var(--cinza-fraco)" />
        <span>
          <strong>{it.author?.full_name ?? '—'}</strong>
          {it.author?.phone && ` · ${it.author.phone}`}
        </span>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          fontSize: '0.82rem',
          marginBottom: '0.3rem',
        }}
      >
        <Clock size={13} color="var(--cinza-fraco)" />
        <span>
          {it.observation_date ? new Date(it.observation_date).toLocaleDateString('pt-BR') : '—'}
          {it.observation_time && ` às ${it.observation_time.slice(0, 5)}`}
        </span>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.4rem',
          fontSize: '0.82rem',
          marginBottom: '0.5rem',
        }}
      >
        <MapPin size={13} color="var(--cinza-fraco)" style={{ marginTop: 2, flexShrink: 0 }} />
        <span>
          {it.municipio ?? '—'}
          {localParts && ` · ${localParts}`}
          {it.latitude != null && it.longitude != null && (
            <>
              <br />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--cinza-fraco)',
                }}
              >
                {it.latitude.toFixed(5)}, {it.longitude.toFixed(5)}
                {it.gps_accuracy_m ? ` · ±${Math.round(it.gps_accuracy_m)}m` : ''}
              </span>
              {mapsUrl && (
                <>
                  {' '}
                  ·{' '}
                  <a href={mapsUrl} target="_blank" rel="noreferrer" style={{ fontWeight: 600 }}>
                    Ver no mapa <ExternalLink size={10} style={{ verticalAlign: '-1px' }} />
                  </a>
                </>
              )}
            </>
          )}
        </span>
      </div>
      {(it.animal_condition || it.behavior) && (
        <div style={{ fontSize: '0.82rem', color: 'var(--cinza-fraco)', marginBottom: '0.5rem' }}>
          {it.animal_condition && (
            <>
              Condição:{' '}
              <strong style={{ color: 'var(--cinza-medio)' }}>
                {ANIMAL_CONDITION_LABELS[it.animal_condition]}
              </strong>
            </>
          )}
          {it.animal_condition && it.behavior && ' · '}
          {it.behavior && (
            <>
              Comportamento:{' '}
              <strong style={{ color: 'var(--cinza-medio)' }}>
                {BEHAVIOR_LABELS[it.behavior]}
              </strong>
            </>
          )}
        </div>
      )}

      {photos.length > 0 && (
        <div style={{ marginBottom: '0.6rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              fontSize: '0.78rem',
              color: 'var(--cinza-fraco)',
              marginBottom: '0.4rem',
            }}
          >
            <Paperclip size={12} /> {photos.length} anexo(s)
          </div>
          <div style={{ display: 'flex', gap: '0.4rem', overflowX: 'auto' }}>
            {photos.map((p) => (
              <a href={p.url} target="_blank" rel="noreferrer" key={p.id} style={{ flexShrink: 0 }}>
                {p.media_type === 'video' ? (
                  <video
                    src={p.url}
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 8,
                      objectFit: 'cover',
                      background: 'var(--fundo)',
                    }}
                  />
                ) : (
                  <img
                    src={p.url}
                    alt=""
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 8,
                      objectFit: 'cover',
                      background: 'var(--fundo)',
                    }}
                  />
                )}
              </a>
            ))}
          </div>
        </div>
      )}

      {it.notes && <p style={{ fontSize: '0.85rem', margin: '0 0 0.6rem' }}>{it.notes}</p>}
      <Link
        to={`/registro/${it.id}`}
        style={{ fontSize: '0.78rem', fontWeight: 700, display: 'block', marginBottom: '0.7rem' }}
      >
        Ver registro completo →
      </Link>

      {footer}
    </div>
  )
}
