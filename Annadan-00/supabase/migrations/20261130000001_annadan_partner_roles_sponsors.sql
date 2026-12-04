-- Annadan product update: partner programme, sponsor directory and role-safe food claims.
create table if not exists public.partner_packages (
  code text primary key,
  name text not null,
  price_inr integer not null check (price_inr >= 0),
  billing_period text not null default 'monthly' check (billing_period in ('monthly','yearly','one_time')),
  summary text not null default '',
  benefits jsonb not null default '[]'::jsonb,
  display_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);
insert into public.partner_packages (code, name, price_inr, billing_period, summary, benefits, display_order, is_active) values
 ('community', 'Community Supporter', 499, 'monthly', 'A simple way to support local food rescue.', '["Community partner listing","Monthly impact summary","Digital thank-you certificate"]'::jsonb, 1, true),
 ('impact', 'Impact Partner', 1499, 'monthly', 'Help expand food rescue in your neighbourhood.', '["All Community benefits","Featured partner placement","Quarterly impact report"]'::jsonb, 2, true),
 ('champion', 'Champion Partner', 4999, 'monthly', 'Support a wider, measurable community impact.', '["All Impact benefits","Priority campaign visibility","Partner spotlight feature"]'::jsonb, 3, true)
on conflict (code) do update set name=excluded.name, price_inr=excluded.price_inr, billing_period=excluded.billing_period, summary=excluded.summary, benefits=excluded.benefits, display_order=excluded.display_order, is_active=excluded.is_active;

create table if not exists public.partner_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  package_code text not null references public.partner_packages(code),
  organization_name text not null check (length(trim(organization_name)) between 2 and 160),
  contact_name text not null check (length(trim(contact_name)) between 2 and 120),
  contact_email text not null,
  contact_phone text not null check (length(trim(contact_phone)) between 7 and 25),
  website text not null default '',
  message text not null default '' check (length(message) <= 1500),
  agreed_price_inr integer not null check (agreed_price_inr >= 0),
  status text not null default 'pending' check (status in ('pending','reviewing','approved','rejected')),
  payment_status text not null default 'not_started' check (payment_status in ('not_started','pending','paid','failed','refunded')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists partner_applications_user_idx on public.partner_applications(user_id, created_at desc);
alter table public.partner_applications enable row level security;
drop policy if exists partner_applications_insert_own on public.partner_applications;
create policy partner_applications_insert_own on public.partner_applications for insert to authenticated with check (user_id=(select auth.uid()));
drop policy if exists partner_applications_select_own_or_admin on public.partner_applications;
create policy partner_applications_select_own_or_admin on public.partner_applications for select to authenticated using (user_id=(select auth.uid()) or (select public.is_annadan_admin()));

create table if not exists public.community_sponsors (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 2 and 140),
  tagline text not null default '', logo_url text not null default '', website_url text not null default '',
  display_order integer not null default 0, is_active boolean not null default true, created_at timestamptz not null default now()
);
alter table public.community_sponsors enable row level security;
drop policy if exists community_sponsors_public_active on public.community_sponsors;
create policy community_sponsors_public_active on public.community_sponsors for select to anon, authenticated using (is_active=true or (select public.is_annadan_admin()));
drop policy if exists community_sponsors_admin_manage on public.community_sponsors;
create policy community_sponsors_admin_manage on public.community_sponsors for all to authenticated using ((select public.is_annadan_admin())) with check ((select public.is_annadan_admin()));

alter table public.partner_packages enable row level security;
drop policy if exists partner_packages_public_active on public.partner_packages;
create policy partner_packages_public_active on public.partner_packages for select to anon, authenticated using (is_active=true or (select public.is_annadan_admin()));
drop policy if exists profile_update_self on public.profiles;
create policy profile_update_self on public.profiles for update to authenticated using (id=(select auth.uid())) with check (id=(select auth.uid()) and role=(select public.current_annadan_role()));
grant select on public.partner_packages, public.community_sponsors to anon, authenticated;
grant select, insert on public.partner_applications to authenticated;
grant insert, update, delete on public.community_sponsors to authenticated;

create or replace function public.claim_food_listing(p_listing_id uuid, p_quantity_requested integer, p_message text default '')
returns public.food_claims language plpgsql security definer set search_path='public' set row_security='off'
as $function$
declare acting_user uuid := auth.uid(); acting_role text; listing_row public.food_listings; claim_row public.food_claims;
begin
  if acting_user is null then raise exception 'Sign in before requesting food.'; end if;
  select role into acting_role from public.profiles where id=acting_user;
  if acting_role is null or acting_role not in ('ngo','requester') then raise exception 'Only receiver or NGO accounts can request food. Volunteer accounts cannot request food.'; end if;
  if p_quantity_requested is null or p_quantity_requested<1 then raise exception 'Requested quantity must be at least 1.'; end if;
  if length(coalesce(p_message,''))>1000 then raise exception 'Request message must be 1000 characters or fewer.'; end if;
  select * into listing_row from public.food_listings where id=p_listing_id for update;
  if not found then raise exception 'Food listing not found.'; end if;
  if listing_row.donor_id=acting_user then raise exception 'You cannot request your own food listing.'; end if;
  if listing_row.status<>'available' or listing_row.pickup_deadline<=now() then raise exception 'This food listing is no longer available.'; end if;
  if p_quantity_requested>listing_row.quantity-listing_row.reserved_quantity then raise exception 'Requested quantity exceeds the remaining available quantity.'; end if;
  insert into public.food_claims(listing_id,requester_id,quantity_requested,message,status) values(p_listing_id,acting_user,p_quantity_requested,coalesce(trim(p_message),''),'pending') returning * into claim_row;
  update public.food_listings set reserved_quantity=reserved_quantity+p_quantity_requested,status=case when reserved_quantity+p_quantity_requested>=quantity then 'fully_reserved' else 'available' end where id=p_listing_id;
  return claim_row;
end;
$function$;
revoke all on function public.claim_food_listing(uuid,integer,text) from public, anon;
grant execute on function public.claim_food_listing(uuid,integer,text) to authenticated;
revoke all on function public.handle_new_auth_user() from public, anon, authenticated;
revoke all on function public.rls_auto_enable() from public, anon, authenticated;
