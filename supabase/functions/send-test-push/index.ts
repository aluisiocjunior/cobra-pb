import { createClient } from 'jsr:@supabase/supabase-js@2'
import webpush from 'npm:web-push@3.6.7'

// Envia uma notificação push apenas para o próprio usuário autenticado,
// permitindo autoteste do fluxo de inscrição/entrega sem um avistamento real.
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

Deno.serve(async (req: Request) => {
  try {
    const authHeader = req.headers.get('Authorization')
    if (!authHeader) return json({ error: 'não autenticado' }, 401)

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const anonKey = Deno.env.get('SUPABASE_ANON_KEY')!
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!

    // Cliente com o token do chamador, só para descobrir quem é.
    const caller = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
    })
    const { data: userData, error: userError } = await caller.auth.getUser()
    if (userError || !userData.user) return json({ error: 'usuário inválido' }, 401)

    // Service role: lê as chaves VAPID e os tokens sem restrição de RLS.
    const admin = createClient(supabaseUrl, serviceRoleKey)
    const { data: secrets, error: secretsError } = await admin
      .from('app_secrets')
      .select('key,value')
      .in('key', ['vapid_public_key', 'vapid_private_key'])
    if (secretsError || !secrets || secrets.length < 2) {
      throw new Error('Chaves VAPID não configuradas')
    }
    const secret = (key: string) => secrets.find((s) => s.key === key)!.value
    webpush.setVapidDetails(
      'mailto:contato@cobrapb.app',
      secret('vapid_public_key'),
      secret('vapid_private_key'),
    )

    const { data: tokens, error: tokensError } = await admin
      .from('push_tokens')
      .select('id,token')
      .eq('user_id', userData.user.id)
    if (tokensError) throw tokensError
    if (!tokens?.length) return json({ error: 'nenhuma inscrição push encontrada para este usuário' }, 404)

    const payload = JSON.stringify({
      title: 'Notificação de teste',
      body: 'Se você recebeu isto, as notificações push estão funcionando! 🐍',
      url: '/perfil',
    })

    let delivered = 0
    const invalidIds: string[] = []
    const errors: string[] = []
    for (const row of tokens) {
      try {
        await webpush.sendNotification(JSON.parse(row.token), payload)
        delivered++
      } catch (err) {
        const statusCode = (err as { statusCode?: number })?.statusCode
        if (statusCode === 404 || statusCode === 410) invalidIds.push(row.id)
        errors.push((err as Error).message ?? String(err))
      }
    }
    if (invalidIds.length) await admin.from('push_tokens').delete().in('id', invalidIds)

    return json({ ok: delivered > 0, delivered, total: tokens.length, errors }, delivered > 0 ? 200 : 500)
  } catch (err) {
    return json({ error: (err as Error).message }, 500)
  }
})
