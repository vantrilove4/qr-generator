create table if not exists public.tracked_qr_codes (
  code text primary key check (code ~ '^[a-f0-9]{20}$'),
  target_url text not null check (
    char_length(target_url) between 1 and 2048
    and target_url ~* '^https?://'
  ),
  created_at timestamptz not null default now(),
  access_count bigint not null default 0 check (access_count >= 0),
  last_accessed_at timestamptz
);

alter table public.tracked_qr_codes enable row level security;
revoke all on table public.tracked_qr_codes from anon, authenticated;

create or replace function public.create_tracked_qr(p_target_url text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_code text;
  v_attempt integer := 0;
begin
  if p_target_url is null
    or pg_catalog.char_length(p_target_url) = 0
    or pg_catalog.char_length(p_target_url) > 2048
    or p_target_url !~* '^https?://'
  then
    raise exception 'Invalid target URL' using errcode = '22023';
  end if;

  loop
    v_code := pg_catalog.substr(
      pg_catalog.replace(pg_catalog.gen_random_uuid()::text, '-', ''),
      1,
      20
    );
    insert into public.tracked_qr_codes (code, target_url)
    values (v_code, p_target_url)
    on conflict (code) do nothing;

    if found then
      return v_code;
    end if;

    v_attempt := v_attempt + 1;
    if v_attempt >= 5 then
      raise exception 'Could not allocate a tracked QR code' using errcode = 'P0001';
    end if;
  end loop;
end;
$$;

create or replace function public.record_tracked_qr_access(p_code text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_target_url text;
begin
  if p_code is null or p_code !~ '^[a-f0-9]{20}$' then
    return null;
  end if;

  update public.tracked_qr_codes
  set access_count = access_count + 1,
      last_accessed_at = pg_catalog.now()
  where code = p_code
  returning target_url into v_target_url;

  return v_target_url;
end;
$$;

create or replace function public.get_tracked_qr_stats(p_code text)
returns table (
  access_count bigint,
  created_at timestamptz,
  last_accessed_at timestamptz
)
language sql
security definer
set search_path = ''
as $$
  select qr.access_count, qr.created_at, qr.last_accessed_at
  from public.tracked_qr_codes as qr
  where p_code ~ '^[a-f0-9]{20}$'
    and qr.code = p_code
  limit 1;
$$;

revoke all on function public.create_tracked_qr(text) from public;
revoke all on function public.record_tracked_qr_access(text) from public;
revoke all on function public.get_tracked_qr_stats(text) from public;
grant execute on function public.create_tracked_qr(text) to anon, authenticated;
grant execute on function public.record_tracked_qr_access(text) to anon, authenticated;
grant execute on function public.get_tracked_qr_stats(text) to anon, authenticated;
