interface Props {
  venomous: boolean | null | undefined
  confirmed: boolean
  size?: 'sm' | 'md'
}
export default function SpeciesStamp({ venomous, confirmed, size = 'md' }: Props) {
  if (!confirmed || venomous === null || venomous === undefined)
    return (
      <span
        className="selo selo-aguardando"
        style={size === 'sm' ? { fontSize: '0.62rem' } : undefined}
      >
        Aguardando identificação
      </span>
    )
  return venomous ? (
    <span
      className="selo selo-peconhenta"
      style={size === 'sm' ? { fontSize: '0.62rem' } : undefined}
    >
      Peçonhenta
    </span>
  ) : (
    <span
      className="selo selo-nao-peconhenta"
      style={size === 'sm' ? { fontSize: '0.62rem' } : undefined}
    >
      Não peçonhenta
    </span>
  )
}
