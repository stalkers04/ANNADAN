-- The selected package controls the application price and all applications start unapproved.
create or replace function public.prepare_partner_application()
returns trigger
language plpgsql
security definer
set search_path = 'public'
as $function$
declare package_row public.partner_packages;
begin
  select * into package_row from public.partner_packages where code = new.package_code and is_active = true;
  if not found then raise exception 'This partner package is not available.'; end if;
  new.agreed_price_inr := package_row.price_inr;
  new.status := 'pending';
  new.payment_status := 'not_started';
  new.updated_at := now();
  return new;
end;
$function$;
revoke all on function public.prepare_partner_application() from public, anon, authenticated;
drop trigger if exists partner_application_prepare on public.partner_applications;
create trigger partner_application_prepare before insert on public.partner_applications
for each row execute function public.prepare_partner_application();
