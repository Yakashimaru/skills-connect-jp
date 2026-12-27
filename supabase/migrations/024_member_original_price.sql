-- Crossed-out original price shown above each discounted members price.
-- note_en / note_ja now also carry the line under the price (the upfront
-- total, or for the invitation-only tier, the travel expenses note).

alter table member_offer
  add column if not exists original_price text not null default '';

drop function if exists get_member_offer(text);

create function get_member_offer(p_code text)
returns table (
  programme_id text,
  original_price text,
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
  select o.programme_id, o.original_price, o.price_en, o.price_ja,
         o.payment_link, o.label_en, o.label_ja, o.name_en, o.name_ja,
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
