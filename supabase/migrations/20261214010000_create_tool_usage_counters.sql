create table if not exists public.tool_usage_counters (
  counter_key text primary key check (
    counter_key in ('qr_created', 'qr_scanned', 'short_links_created')
  ),
  counter_value bigint not null default 0 check (counter_value >= 0)
);

alter table public.tool_usage_counters enable row level security;
revoke all on table public.tool_usage_counters from anon, authenticated;

do $$
declare
  qr_created_total bigint := 0;
  qr_scanned_total bigint := 0;
  short_links_total bigint := 0;
begin
  if pg_catalog.to_regclass('public.qr_downloads') is not null then
    execute $query$
      select
        coalesce(max(downloads) filter (where qr_text::text = '1'), 0)::bigint,
        coalesce(max(downloads) filter (where qr_text::text = '2'), 0)::bigint
      from public.qr_downloads
    $query$
    into qr_created_total, qr_scanned_total;
  end if;

  if pg_catalog.to_regclass('public.short_links') is not null then
    execute 'select count(*)::bigint from public.short_links'
    into short_links_total;
  end if;

  insert into public.tool_usage_counters (counter_key, counter_value)
  values
    ('qr_created', qr_created_total),
    ('qr_scanned', qr_scanned_total),
    ('short_links_created', short_links_total)
  on conflict (counter_key) do nothing;
end;
$$;

create or replace function public.get_tool_usage_count(p_metric_key text)
returns bigint
language sql
security definer
set search_path = ''
as $$
  select coalesce(
    (
      select counter_value
      from public.tool_usage_counters
      where counter_key = p_metric_key
        and p_metric_key in ('qr_created', 'qr_scanned', 'short_links_created')
    ),
    0::bigint
  );
$$;

create or replace function public.increment_tool_usage_count(p_metric_key text)
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_count bigint;
begin
  if p_metric_key not in ('qr_created', 'qr_scanned') then
    raise exception 'Invalid tool usage counter' using errcode = '22023';
  end if;

  insert into public.tool_usage_counters (counter_key, counter_value)
  values (p_metric_key, 1)
  on conflict (counter_key) do update
    set counter_value = public.tool_usage_counters.counter_value + 1
  returning counter_value into v_count;

  return v_count;
end;
$$;

create or replace function public.track_short_link_creation()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.tool_usage_counters (counter_key, counter_value)
  values ('short_links_created', 1)
  on conflict (counter_key) do update
    set counter_value = public.tool_usage_counters.counter_value + 1;

  return new;
end;
$$;

drop trigger if exists track_short_link_creation on public.short_links;
create trigger track_short_link_creation
after insert on public.short_links
for each row execute function public.track_short_link_creation();

revoke all on function public.get_tool_usage_count(text) from public;
revoke all on function public.increment_tool_usage_count(text) from public;
revoke all on function public.track_short_link_creation() from public;
grant execute on function public.get_tool_usage_count(text) to anon, authenticated;
grant execute on function public.increment_tool_usage_count(text) to anon, authenticated;
