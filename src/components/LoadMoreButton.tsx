interface Props {
  visible: boolean
  loading: boolean
  onClick: () => void
}

/** Botão "Carregar mais" ao final de listas paginadas. */
export default function LoadMoreButton({ visible, loading, onClick }: Props) {
  if (!visible && !loading) return null
  return (
    <button
      type="button"
      className="btn btn-outline rounded-full load-more"
      onClick={onClick}
      disabled={loading}
    >
      {loading ? 'Carregando…' : 'Carregar mais'}
    </button>
  )
}
