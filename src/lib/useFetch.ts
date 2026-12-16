import { useEffect, useState } from 'react'

interface Settled<T> {
  token: string
  data: T | undefined
  error: string | null
}

/**
 * Carrega dados assíncronos ao montar e sempre que `key` mudar.
 * `reload` refaz a consulta e `setData` permite atualizações locais otimistas.
 */
export function useFetch<T>(fetcher: () => PromiseLike<T>, key: string) {
  const [version, setVersion] = useState(0)
  const [settled, setSettled] = useState<Settled<T>>()
  const token = `${key}:${version}`

  useEffect(() => {
    let active = true
    Promise.resolve(fetcher()).then(
      (data) => active && setSettled({ token, data, error: null }),
      (err: Error) => active && setSettled({ token, data: undefined, error: err.message }),
    )
    return () => {
      active = false
    }
    // `fetcher` é recriado a cada render; a identidade da consulta é a `key`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  return {
    data: settled?.data,
    error: settled?.error ?? null,
    loading: settled?.token !== token,
    reload: () => setVersion((v) => v + 1),
    setData: (update: (current: T | undefined) => T) =>
      setSettled((s) => ({ token: s?.token ?? token, error: null, data: update(s?.data) })),
  }
}
