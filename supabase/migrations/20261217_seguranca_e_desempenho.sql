-- Endurecimento de segurança e desempenho do banco.
-- Corrige escalonamento de privilégio em profiles (is_admin/active), isola funções auxiliares
-- em schema privado, reescreve as políticas RLS com initplan e restringe o Storage.

-- 1) Funções auxiliares em schema privado (fora da API REST/RPC)
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to anon, authenticated;

create or replace function private.is_admin(uid uuid) returns boolean
language sql stable security definer set search_path = ''
as $$ select coalesce((select is_admin from public.profiles where id = uid), false) $$;

create or replace function private.is_moderator_or_admin(uid uuid) returns boolean
language sql stable security definer set search_path = ''
as $$ select coalesce((select role in ('moderador', 'admin') from public.profiles where id = uid), false) $$;

create or replace function private.is_active(uid uuid) returns boolean
language sql stable security definer set search_path = ''
as $$ select coalesce((select active from public.profiles where id = uid), false) $$;

revoke all on function private.is_admin(uuid), private.is_moderator_or_admin(uuid), private.is_active(uuid) from public;
grant execute on function private.is_admin(uuid), private.is_moderator_or_admin(uuid), private.is_active(uuid) to anon, authenticated;

-- 2) Perfis: somente administradores alteram papel, is_admin ou active
create or replace function public.enforce_profile_role_security() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if auth.uid() is null or private.is_admin(auth.uid()) then
    return new;
  end if;
  if tg_op = 'INSERT' then
    new.role := 'usuario';
    new.is_admin := false;
    new.active := true;
  elsif new.role is distinct from old.role
     or new.is_admin is distinct from old.is_admin
     or new.active is distinct from old.active then
    raise exception 'Somente administradores podem alterar papel ou status de usuários';
  end if;
  return new;
end;
$$;

create or replace function public.enforce_sighting_moderation_rules() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if auth.uid() is null then
    return new; -- execução via SQL/service role
  end if;

  if (new.confirmed_species_id is distinct from old.confirmed_species_id
      or new.identified_by is distinct from old.identified_by)
     and not private.is_admin(auth.uid()) then
    raise exception 'Somente administrador/especialista pode confirmar a identificação da espécie';
  end if;

  if new.deleted_at is distinct from old.deleted_at and not private.is_admin(auth.uid()) then
    raise exception 'Somente administrador pode remover ou restaurar um registro';
  end if;

  if not private.is_moderator_or_admin(auth.uid()) then
    if new.status is distinct from old.status
       or new.reviewed_by is distinct from old.reviewed_by
       or new.reviewed_at is distinct from old.reviewed_at
       or new.review_note is distinct from old.review_note then
      raise exception 'Somente moderadores/administradores podem alterar campos de moderação';
    end if;
    if old.status not in ('aguardando_revisao', 'correcao_solicitada') then
      raise exception 'O registro não pode mais ser editado pelo autor neste status';
    end if;
  end if;
  return new;
end;
$$;

-- jitter_sighting_location sobrescrevia o resultado de fuzz_sighting_location (código morto)
drop trigger if exists trg_fuzz_sighting_location on public.sightings;
drop function if exists public.fuzz_sighting_location();

-- 3) Políticas RLS reescritas: (select auth.uid()) avaliado uma vez por consulta
do $$
declare r record;
begin
  for r in select tablename, policyname from pg_policies where schemaname = 'public' loop
    execute format('drop policy %I on public.%I', r.policyname, r.tablename);
  end loop;
end $$;

-- profiles
create policy "Perfil próprio ou moderação" on public.profiles for select to authenticated
  using ((select auth.uid()) = id or (select private.is_moderator_or_admin((select auth.uid()))));
create policy "Cria o próprio perfil" on public.profiles for insert to authenticated
  with check ((select auth.uid()) = id);
create policy "Edita o próprio perfil ou admin" on public.profiles for update to authenticated
  using ((select auth.uid()) = id or (select private.is_admin((select auth.uid()))))
  with check ((select auth.uid()) = id or (select private.is_admin((select auth.uid()))));

-- species e galeria
create policy "Catálogo público" on public.species for select to anon, authenticated
  using (active or (select private.is_admin((select auth.uid()))));
create policy "Admin insere espécie" on public.species for insert to authenticated
  with check ((select private.is_admin((select auth.uid()))));
create policy "Admin edita espécie" on public.species for update to authenticated
  using ((select private.is_admin((select auth.uid()))))
  with check ((select private.is_admin((select auth.uid()))));
create policy "Galeria pública" on public.species_photos for select to anon, authenticated using (true);
create policy "Admin insere foto de espécie" on public.species_photos for insert to authenticated
  with check ((select private.is_admin((select auth.uid()))));
create policy "Admin edita foto de espécie" on public.species_photos for update to authenticated
  using ((select private.is_admin((select auth.uid())))) with check ((select private.is_admin((select auth.uid()))));
create policy "Admin apaga foto de espécie" on public.species_photos for delete to authenticated
  using ((select private.is_admin((select auth.uid()))));

-- municípios, primeiros socorros e conteúdo de páginas
create policy "Municípios públicos" on public.municipios_pb for select to anon, authenticated using (true);
create policy "Admin insere município" on public.municipios_pb for insert to authenticated
  with check ((select private.is_admin((select auth.uid()))));
create policy "Admin edita município" on public.municipios_pb for update to authenticated
  using ((select private.is_admin((select auth.uid())))) with check ((select private.is_admin((select auth.uid()))));
create policy "Admin apaga município" on public.municipios_pb for delete to authenticated
  using ((select private.is_admin((select auth.uid()))));
create policy "Primeiros socorros públicos" on public.first_aid_info for select to anon, authenticated using (true);
create policy "Conteúdo de página público" on public.page_content for select to anon, authenticated using (true);
create policy "Admin insere conteúdo" on public.page_content for insert to authenticated
  with check ((select private.is_admin((select auth.uid()))));
create policy "Admin edita conteúdo" on public.page_content for update to authenticated
  using ((select private.is_admin((select auth.uid())))) with check ((select private.is_admin((select auth.uid()))));

-- sightings
create policy "Autor ou moderação veem registros" on public.sightings for select to authenticated
  using ((select auth.uid()) = user_id or (select private.is_moderator_or_admin((select auth.uid()))));
create policy "Usuário ativo cria registro" on public.sightings for insert to authenticated
  with check ((select auth.uid()) = user_id and status = 'aguardando_revisao'
              and (select private.is_active((select auth.uid()))));
create policy "Autor ou moderação editam registros" on public.sightings for update to authenticated
  using ((select auth.uid()) = user_id or (select private.is_moderator_or_admin((select auth.uid()))))
  with check ((select auth.uid()) = user_id or (select private.is_moderator_or_admin((select auth.uid()))));
create policy "Autor ou admin apagam registros" on public.sightings for delete to authenticated
  using ((select auth.uid()) = user_id or (select private.is_admin((select auth.uid()))));

-- mídia dos registros e histórico de moderação
create policy "Mídia visível conforme status do registro" on public.sighting_photos for select to anon, authenticated
  using (exists (select 1 from public.sightings s where s.id = sighting_id
                 and (s.status = 'aprovado' or s.user_id = (select auth.uid())
                      or (select private.is_moderator_or_admin((select auth.uid()))))));
create policy "Autor anexa mídia" on public.sighting_photos for insert to authenticated
  with check (exists (select 1 from public.sightings s where s.id = sighting_id and s.user_id = (select auth.uid())));
create policy "Autor apaga mídia" on public.sighting_photos for delete to authenticated
  using (exists (select 1 from public.sightings s where s.id = sighting_id and s.user_id = (select auth.uid())));
create policy "Autor ou moderação veem histórico" on public.moderation_actions for select to authenticated
  using (exists (select 1 from public.sightings s where s.id = sighting_id and s.user_id = (select auth.uid()))
         or (select private.is_moderator_or_admin((select auth.uid()))));
create policy "Moderação registra ações" on public.moderation_actions for insert to authenticated
  with check (actor_id = (select auth.uid()) and (select private.is_moderator_or_admin((select auth.uid()))));
create policy "Moderação vê notificações" on public.notifications for select to authenticated
  using ((select private.is_moderator_or_admin((select auth.uid()))));

-- notificações push e denúncias
create policy "Usuário gerencia seus tokens" on public.push_tokens for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Autor ou admin veem denúncias" on public.reports for select to authenticated
  using ((select auth.uid()) = reporter_id or (select private.is_admin((select auth.uid()))));
create policy "Usuário ativo denuncia" on public.reports for insert to authenticated
  with check ((select auth.uid()) = reporter_id and (select private.is_active((select auth.uid()))));
create policy "Admin atualiza denúncias" on public.reports for update to authenticated
  using ((select private.is_admin((select auth.uid())))) with check ((select private.is_admin((select auth.uid()))));

-- 4) Storage: limites por bucket, envio restrito à pasta do usuário e sem listagem pública
update storage.buckets set file_size_limit = 52428800,
  allowed_mime_types = array['image/jpeg','image/png','image/webp','image/heic','image/heif',
                             'video/mp4','video/quicktime','video/webm','application/pdf']
  where id = 'sighting-photos';
update storage.buckets set file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg','image/png','image/webp']
  where id = 'species-photos';

do $$
declare r record;
begin
  for r in select policyname from pg_policies where schemaname = 'storage' and tablename = 'objects' loop
    execute format('drop policy %I on storage.objects', r.policyname);
  end loop;
end $$;

create policy "Usuário ativo envia na própria pasta" on storage.objects for insert to authenticated
  with check (bucket_id = 'sighting-photos'
              and (storage.foldername(name))[1] = (select auth.uid())::text
              and (select private.is_active((select auth.uid()))));
create policy "Usuário vê e apaga os próprios arquivos" on storage.objects for select to authenticated
  using (bucket_id = 'sighting-photos' and owner = (select auth.uid()));
create policy "Usuário apaga os próprios arquivos" on storage.objects for delete to authenticated
  using (bucket_id = 'sighting-photos' and owner = (select auth.uid()));
create policy "Admin gerencia fotos de espécies" on storage.objects for all to authenticated
  using (bucket_id = 'species-photos' and (select private.is_admin((select auth.uid()))))
  with check (bucket_id = 'species-photos' and (select private.is_admin((select auth.uid()))));

-- 5) Funções antigas expostas via RPC: removidas ou sem permissão de execução
drop function if exists public.is_admin(uuid);
drop function if exists public.is_moderator(uuid);
drop function if exists public.is_moderator_or_admin(uuid);
drop function if exists public.get_user_role(uuid);
revoke execute on function public.handle_new_user(), public.enforce_profile_role_security(),
  public.enforce_sighting_moderation_rules() from public, anon, authenticated;

-- 6) Índice parcial para a listagem pública de registros aprovados
create index if not exists idx_sightings_aprovados on public.sightings (created_at desc)
  where status = 'aprovado' and deleted_at is null;
