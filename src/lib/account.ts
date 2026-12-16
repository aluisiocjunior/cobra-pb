import { supabase } from './supabase'

/** Reúne os dados pessoais do usuário (LGPD, art. 18) em um objeto serializável. */
export async function collectMyData(userId: string) {
  const [profile, sightings, reports] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', userId).maybeSingle(),
    supabase.from('sightings').select('*, sighting_photos(*)').eq('user_id', userId),
    supabase.from('reports').select('*').eq('reporter_id', userId),
  ])
  return {
    exportado_em: new Date().toISOString(),
    perfil: profile.data,
    registros: sightings.data ?? [],
    denuncias: reports.data ?? [],
  }
}

/** Baixa os dados do usuário como arquivo JSON. */
export async function downloadMyData(userId: string): Promise<void> {
  const data = await collectMyData(userId)
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }),
  )
  const link = document.createElement('a')
  link.href = url
  link.download = `meus-dados-cobra-pb-${new Date().toISOString().slice(0, 10)}.json`
  link.click()
  URL.revokeObjectURL(url)
}

/** Exclui a conta e todos os dados do usuário (executado por uma Edge Function). */
export async function deleteMyAccount(): Promise<{ error: string | null }> {
  const { data, error } = await supabase.functions.invoke('delete-account', {
    body: { confirm: 'EXCLUIR' },
  })
  if (error) {
    // Respostas de erro da função trazem a mensagem no corpo.
    const detail = await (error as { context?: Response }).context?.json().catch(() => null)
    return { error: detail?.error ?? error.message }
  }
  return { error: data?.ok ? null : (data?.error ?? 'Não foi possível excluir a conta.') }
}
