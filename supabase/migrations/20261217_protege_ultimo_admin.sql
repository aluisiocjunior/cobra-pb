-- Impede rebaixar, desativar ou excluir o último administrador ativo.
create or replace function public.protect_last_admin() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if old.is_admin and old.active
     and (tg_op = 'DELETE' or not new.is_admin or not new.active)
     and not exists (select 1 from public.profiles where is_admin and active and id <> old.id) then
    raise exception 'Deve existir ao menos um administrador ativo';
  end if;
  return case when tg_op = 'DELETE' then old else new end;
end;
$$;

revoke execute on function public.protect_last_admin() from public, anon, authenticated;

create trigger trg_03_protect_last_admin
  before update or delete on public.profiles
  for each row execute function public.protect_last_admin();
