-- Premium site: founder profile and code-gated member offer.
-- Names, photos, prices and payment links live here, not in the public repo.

-- ---------------------------------------------------------------------------
-- Founder / team profiles (public, read-only)
-- ---------------------------------------------------------------------------
create table if not exists site_profiles (
  id          uuid primary key default gen_random_uuid(),
  sort_order  int  not null default 0,
  published   boolean not null default false,
  name_en     text not null,
  name_ja     text not null,
  title_en    text not null default '',
  title_ja    text not null default '',
  bio_en      text not null default '',
  bio_ja      text not null default '',
  photo_url   text,
  created_at  timestamptz not null default now()
);

alter table site_profiles enable row level security;

create policy "Anyone can read published profiles"
  on site_profiles for select
  using (published);

grant select on site_profiles to anon, authenticated;

-- Public bucket for profile photos (upload via the dashboard, copy the URL
-- into site_profiles.photo_url)
insert into storage.buckets (id, name, public)
values ('site-images', 'site-images', true)
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- Member access codes and offer (no direct access from the browser)
-- ---------------------------------------------------------------------------
create table if not exists member_access_codes (
  code        text primary key,           -- the shared code, case-insensitive
  label       text not null default '',   -- private note, e.g. 'consultation code'
  active      boolean not null default true,
  expires_at  timestamptz,
  created_at  timestamptz not null default now()
);

alter table member_access_codes enable row level security;
-- No policies: only the service role / dashboard can read or write.

create table if not exists member_offer (
  programme_id  text primary key check (programme_id in ('3m', '6m', '12m')),
  price_en      text not null,             -- display text, e.g. '¥60,000 / month (excl. tax)'
  price_ja      text not null,             -- e.g. '月額¥60,000（税抜）'
  payment_link  text                       -- Stripe Payment Link; null = not ready
);

alter table member_offer enable row level security;
-- No policies: read only through get_member_offer().

-- Belt and braces: the browser roles get no table access at all
revoke all on member_access_codes, member_offer from anon, authenticated;

-- Returns the offer only for a valid, active, unexpired code.
-- Returns no rows for a wrong code.
create or replace function get_member_offer(p_code text)
returns table (programme_id text, price_en text, price_ja text, payment_link text)
language sql
security definer
set search_path = public
as $$
  select o.programme_id, o.price_en, o.price_ja, o.payment_link
  from member_offer o
  where exists (
    select 1 from member_access_codes c
    where lower(c.code) = lower(trim(p_code))
      and c.active
      and (c.expires_at is null or c.expires_at > now())
  )
  order by case o.programme_id when '3m' then 1 when '6m' then 2 else 3 end;
$$;

revoke all on function get_member_offer(text) from public;
grant execute on function get_member_offer(text) to anon, authenticated;

-- Example data (run separately in the SQL editor, with real values):
-- insert into member_offer values
--   ('3m',  '¥… / month (excl. tax)', '月額¥…（税抜）', 'https://buy.stripe.com/…'),
--   ('6m',  '…', '…', null),
--   ('12m', '…', '…', null);
-- One shared code, used in person at consultations. To change it later,
-- edit this row (or set active = false and add a new one):
-- insert into member_access_codes (code, label)
--   values ('choose-a-code', 'consultation code');
