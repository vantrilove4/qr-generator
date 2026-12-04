create table if not exists public.short_links (
  slug text primary key check (slug ~ '^[a-f0-9]{12}$'),
  target_url text not null check (char_length(target_url) between 1 and 2048),
  created_at timestamptz not null default now(),
  click_count bigint not null default 0 check (click_count >= 0)
);

alter table public.short_links enable row level security;
revoke all on table public.short_links from anon, authenticated;

create or replace function public.create_short_link(p_target_url text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_slug text;
  v_attempt integer := 0;
begin
  if p_target_url is null
    or char_length(p_target_url) > 2048
    or p_target_url !~* '^https?://'
  then
    raise exception 'Invalid target URL' using errcode = '22023';
  end if;

  loop
    v_slug := substr(replace(gen_random_uuid()::text, '-', ''), 1, 12);
    insert into public.short_links (slug, target_url)
    values (v_slug, p_target_url)
    on conflict (slug) do nothing;

    if found then
      return v_slug;
    end if;

    v_attempt := v_attempt + 1;
    if v_attempt >= 5 then
      raise exception 'Could not allocate a short link' using errcode = 'P0001';
    end if;
  end loop;
end;
$$;

create or replace function public.resolve_short_link(p_slug text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_target_url text;
begin
  if p_slug is null or p_slug !~ '^[a-f0-9]{12}$' then
    return null;
  end if;

  update public.short_links
  set click_count = click_count + 1
  where slug = p_slug
  returning target_url into v_target_url;

  return v_target_url;
end;
$$;

revoke all on function public.create_short_link(text) from public;
revoke all on function public.resolve_short_link(text) from public;
grant execute on function public.create_short_link(text) to anon, authenticated;
grant execute on function public.resolve_short_link(text) to anon, authenticated;
