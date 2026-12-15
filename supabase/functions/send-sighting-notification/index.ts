import { createClient } from 'jsr:@supabase/supabase-js@2'
import webpush from 'npm:web-push@3.6.7'

// Dispara push para os inscritos quando um avistamento é aprovado.
// Restrito a moderadores/admins e a registros com status "aprovado".
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

interface SightingRow {
  status?: string
  municipio?: string | null
  species?: { common_name?: string } | null
}

Deno.serve(async (req: Request) => {
  try {
    const authHeader = req.headers.get('Authorization')
    if (!authHeader) return json({ error: 'não autenticado' }, 401)

    const { sighting_id } = await req.json()
    if (!sighting_id) return json({ error: 'sighting_id é obrigatório' }, 400)

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const anonKey = Deno.env.get('SUPABASE_ANON_KEY')!
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!

    // A identidade vem do token, nunca do corpo da requisição.
    const caller = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
    })
    const { data: userData, error: userError } = await caller.auth.getUser()
    if (userError || !userData.user) return json({ error: 'usuário inválido' }, 401)

    const supabase = createClient(supabaseUrl, serviceRoleKey)

    const { data: callerProfile, error: callerError } = await supabase
      .from('profiles')
      .select('role,active')
      .eq('id', userData.user.id)
      .maybeSingle()
    const isStaff = callerProfile?.role === 'moderador' || callerProfile?.role === 'admin'
    if (callerError || !callerProfile?.active || !isStaff) {
      return json({ error: 'sem permissão para disparar notificações' }, 403)
    }

    const { data: secrets, error: secretsError } = await supabase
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

    const { data, error: sightingError } = await supabase
      .from('sightings')
      .select(
        'id,status,municipio,confirmed_species_id,suggested_species_id,species:species!sightings_confirmed_species_id_fkey(common_name)',
      )
      .eq('id', sighting_id)
      .maybeSingle()
    if (sightingError || !data) throw new Error('Avistamento não encontrado')

    const sighting = data as unknown as SightingRow
    if (sighting.status !== 'aprovado') return json({ error: 'registro não está aprovado' }, 409)

    const details = [sighting.municipio, sighting.species?.common_name].filter(Boolean)
    const payload = JSON.stringify({
      title: 'Novo registro de serpente na Paraíba',
      body: details.length ? details.join(' · ') : 'Um novo avistamento foi publicado.',
      url: `/registro/${sighting_id}`,
    })

    // Elegíveis: contas ativas com notificações habilitadas (entrega por token do navegador).
    const { data: eligible, error: profilesError } = await supabase
      .from('profiles')
      .select('id')
      .eq('active', true)
      .eq('notify_enabled', true)
    if (profilesError) throw profilesError

    let recipients = 0
    const eligibleIds = (eligible ?? []).map((p) => p.id)
    if (eligibleIds.length) {
      const { data: tokens, error: tokensError } = await supabase
        .from('push_tokens')
        .select('id,user_id,token')
        .in('user_id', eligibleIds)
      if (tokensError) throw tokensError

      const invalidIds: string[] = []
      for (const row of tokens ?? []) {
        try {
          await webpush.sendNotification(JSON.parse(row.token), payload)
          recipients++
        } catch (err) {
          const statusCode = (err as { statusCode?: number })?.statusCode
          if (statusCode === 404 || statusCode === 410) invalidIds.push(row.id)
        }
      }
      if (invalidIds.length) await supabase.from('push_tokens').delete().in('id', invalidIds)
    }

    await supabase.from('notifications').insert({ sighting_id, recipients_count: recipients })
    return json({ ok: true, recipients })
  } catch (err) {
    return json({ error: (err as Error).message }, 500)
  }
})
