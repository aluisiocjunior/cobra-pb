import { useState } from 'react'
import { useFetch } from './useFetch'

/**
 * Lista com botão "Carregar mais": cada clique aumenta o limite pedido ao servidor.
 * Enquanto a nova página chega, a lista anterior continua visível.
 */
export function useLoadMore<T>(
  fetchUpTo: (limit: number) => PromiseLike<T[]>,
  pageSize: number,
  key: string,
) {
  const [limit, setLimit] = useState(pageSize)
  const { data, loading, reload, setData } = useFetch(() => fetchUpTo(limit), `${key}:${limit}`)
  const items = data ?? []
  return {
    items,
    loading,
    reload,
    setData,
    hasMore: !loading && items.length >= limit,
    loadMore: () => setLimit((current) => current + pageSize),
  }
}
