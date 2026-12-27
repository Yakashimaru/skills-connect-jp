-- Invitation-only tier on the private /members page.
-- Its name and features live here, not in the site bundle, so they are
-- only returned to someone who enters a valid access code.

alter table member_offer drop constraint if exists member_offer_programme_id_check;
alter table member_offer add constraint member_offer_programme_id_check
  check (programme_id in ('3m', '6m', '12m', 'private'));

alter table member_offer
  add column if not exists label_en text not null default '',
  add column if not exists label_ja text not null default '',
  add column if not exists name_en text not null default '',
  add column if not exists name_ja text not null default '',
  add column if not exists features_en text[] not null default '{}',
  add column if not exists features_ja text[] not null default '{}',
  add column if not exists note_en text not null default '',
  add column if not exists note_ja text not null default '';

-- Return type changes, so the function has to be dropped first
drop function if exists get_member_offer(text);

create function get_member_offer(p_code text)
returns table (
  programme_id text,
  price_en text,
  price_ja text,
  payment_link text,
  label_en text,
  label_ja text,
  name_en text,
  name_ja text,
  features_en text[],
  features_ja text[],
  note_en text,
  note_ja text
)
language sql
security definer
set search_path = public
as $$
  select o.programme_id, o.price_en, o.price_ja, o.payment_link,
         o.label_en, o.label_ja, o.name_en, o.name_ja,
         o.features_en, o.features_ja, o.note_en, o.note_ja
  from member_offer o
  where exists (
    select 1 from member_access_codes c
    where lower(c.code) = lower(trim(p_code))
      and c.active
      and (c.expires_at is null or c.expires_at > now())
  )
  order by case o.programme_id
    when '3m' then 1 when '6m' then 2 when '12m' then 3 else 4 end;
$$;

revoke all on function get_member_offer(text) from public;
grant execute on function get_member_offer(text) to anon, authenticated;

-- Example row (content is managed in the dashboard):
-- insert into member_offer (programme_id, price_en, price_ja, label_en,
--   label_ja, name_en, name_ja, features_en, features_ja, note_en, note_ja)
-- values ('private', '¥120,000 / month', '月額 ¥120,000',
--   'By invitation only', '完全招待制', 'Private', 'プライベート',
--   array['...'], array['...'], 'Travel expenses are charged separately.',
--   '渡航費は別途ご負担いただきます。');
