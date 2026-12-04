-- Split anonymous public-read policies from signed-in admin checks.
drop policy if exists food_listings_select_visible on public.food_listings;
create policy food_listings_public_select on public.food_listings
for select to anon
using (status = 'available' and pickup_deadline > now() and reserved_quantity < quantity);
create policy food_listings_authenticated_select on public.food_listings
for select to authenticated
using ((status = 'available' and pickup_deadline > now() and reserved_quantity < quantity)
  or donor_id = (select auth.uid()) or (select public.is_annadan_admin()));

drop policy if exists partner_packages_public_active on public.partner_packages;
create policy partner_packages_anon_select on public.partner_packages for select to anon using (is_active = true);
create policy partner_packages_authenticated_select on public.partner_packages
for select to authenticated using (is_active = true or (select public.is_annadan_admin()));

drop policy if exists community_sponsors_public_active on public.community_sponsors;
create policy community_sponsors_anon_select on public.community_sponsors for select to anon using (is_active = true);
create policy community_sponsors_authenticated_select on public.community_sponsors
for select to authenticated using (is_active = true or (select public.is_annadan_admin()));

revoke all on function public.is_annadan_admin() from public, anon, authenticated;
grant execute on function public.is_annadan_admin() to authenticated;
