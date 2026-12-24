-- Premium site: testimonials, and a one-line summary on profiles.
-- Names live here, not in the public repo.

create table if not exists testimonials (
  id          uuid primary key default gen_random_uuid(),
  sort_order  int  not null default 0,
  published   boolean not null default false,
  quote_en    text not null,               -- blank line between paragraphs
  quote_ja    text not null,
  name_en     text not null,               -- how the client is credited
  name_ja     text not null,
  role_en     text not null default '',
  role_ja     text not null default '',
  created_at  timestamptz not null default now()
);

alter table testimonials enable row level security;

create policy "Anyone can read published testimonials"
  on testimonials for select
  using (published);

grant select on testimonials to anon, authenticated;

-- Short line under the name on the About page cards
alter table site_profiles add column if not exists summary_en text not null default '';
alter table site_profiles add column if not exists summary_ja text not null default '';
