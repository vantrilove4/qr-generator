create table if not exists public.site_visit_counters (
  counter_key text primary key check (counter_key = 'site_visits'),
  counter_value bigint not null default 0 check (counter_value >= 0)
);

alter table public.site_visit_counters enable row level security;
revoke all on table public.site_visit_counters from anon, authenticated;

insert into public.site_visit_counters (counter_key, counter_value)
values ('site_visits', 0)
on conflict (counter_key) do nothing;

create or replace function public.register_site_visit()
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_count bigint;
begin
  insert into public.site_visit_counters (counter_key, counter_value)
  values ('site_visits', 1)
  on conflict (counter_key) do update
    set counter_value = public.site_visit_counters.counter_value + 1
  returning counter_value into v_count;

  return v_count;
end;
$$;

create or replace function public.get_site_visit_count()
returns bigint
language sql
security definer
set search_path = ''
as $$
  select coalesce(
    (
      select counter_value
      from public.site_visit_counters
      where counter_key = 'site_visits'
    ),
    0::bigint
  );
$$;

revoke all on function public.register_site_visit() from public;
revoke all on function public.get_site_visit_count() from public;
grant execute on function public.register_site_visit() to anon, authenticated;
grant execute on function public.get_site_visit_count() to anon, authenticated;
