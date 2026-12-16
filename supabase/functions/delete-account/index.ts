import { createClient } from 'jsr:@supabase/supabase-js@2'

// Exclusão de conta (LGPD). O usuário só pode excluir a própria conta: a identidade vem do token,
// nunca do corpo da requisição. Registros, fotos e dados pessoais são removidos em cascata.
const BUCKET = 'sighting-photos'

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

// Os arquivos ficam em {user_id}/{sighting_id}/{arquivo}.
async function removeUserFiles(
  admin: ReturnType<typeof createClient>,
  userId: string,
): Promise<void> {
  const storage = admin.storage.from(BUCKET)
  const { data: folders } = await storage.list(userId, { limit: 1000 })
  const paths: string[] = []
  for (const folder of folders ?? []) {
    const { data: files } = await storage.list(`${userId}/${folder.name}`, { limit: 1000 })
    for (const file of files ?? []) paths.push(`${userId}/${folder.name}/${file.name}`)
  }
  for (let i = 0; i < paths.length; i += 100) {
    await storage.remove(paths.slice(i, i + 100))
  }
}

Deno.serve(async (req: Request) => {
  if (req.method !== 'POST') return json({ error: 'método não permitido' }, 405)
  try {
    const authHeader = req.headers.get('Authorization')
    if (!authHeader) return json({ error: 'não autenticado' }, 401)

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const caller = createClient(supabaseUrl, Deno.env.get('SUPABASE_ANON_KEY')!, {
      global: { headers: { Authorization: authHeader } },
    })
    const { data: userData, error: userError } = await caller.auth.getUser()
    if (userError || !userData.user) return json({ error: 'usuário inválido' }, 401)
    const userId = userData.user.id

    const { confirm } = await req.json().catch(() => ({ confirm: null }))
    if (confirm !== 'EXCLUIR') return json({ error: 'confirmação inválida' }, 400)

    const admin = createClient(supabaseUrl, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)

    // Não deixa o app sem administrador ativo.
    const { data: profile } = await admin
      .from('profiles')
      .select('is_admin')
      .eq('id', userId)
      .maybeSingle()
    if (profile?.is_admin) {
      const { count } = await admin
        .from('profiles')
        .select('id', { count: 'exact', head: true })
        .eq('is_admin', true)
        .eq('active', true)
        .neq('id', userId)
      if (!count) {
        return json(
          { error: 'Você é o único administrador ativo. Promova outra pessoa antes de excluir a conta.' },
          409,
        )
      }
    }

    await removeUserFiles(admin, userId)
    const { error: deleteError } = await admin.auth.admin.deleteUser(userId)
    if (deleteError) throw deleteError
    return json({ ok: true })
  } catch (err) {
    return json({ error: (err as Error).message }, 500)
  }
})
