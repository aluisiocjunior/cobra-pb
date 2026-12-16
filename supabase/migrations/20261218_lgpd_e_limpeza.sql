-- LGPD: permite excluir contas de moderação/administração sem apagar o histórico de ações.
-- As colunas de autoria passam a aceitar nulo (ação mantida, autor anonimizado).
alter table public.moderation_actions alter column actor_id drop not null;

alter table public.moderation_actions
  drop constraint moderation_actions_actor_id_fkey,
  add constraint moderation_actions_actor_id_fkey
    foreign key (actor_id) references public.profiles (id) on delete set null;
alter table public.page_content
  drop constraint page_content_updated_by_fkey,
  add constraint page_content_updated_by_fkey
    foreign key (updated_by) references public.profiles (id) on delete set null;
alter table public.reports
  drop constraint reports_resolved_by_fkey,
  add constraint reports_resolved_by_fkey
    foreign key (resolved_by) references public.profiles (id) on delete set null;
alter table public.sightings
  drop constraint sightings_reviewed_by_fkey,
  add constraint sightings_reviewed_by_fkey
    foreign key (reviewed_by) references public.profiles (id) on delete set null,
  drop constraint sightings_identified_by_fkey,
  add constraint sightings_identified_by_fkey
    foreign key (identified_by) references public.profiles (id) on delete set null;

-- Tabelas sem uso: primeiros socorros agora vem do guia (page_content) e o backup do catálogo
-- anterior cumpriu seu papel.
drop table if exists public.first_aid_info;
drop table if exists public.species_backup_20261216;
