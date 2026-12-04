create table if not exists public.community_feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  topic text not null check (topic in ('Donation experience','Food request experience','Pickup experience','Overall experience')),
  rating integer not null check (rating between 1 and 5),
  comment text not null default '' check (length(comment)<=1000),
  created_at timestamptz not null default now()
);
create index if not exists community_feedback_user_idx on public.community_feedback(user_id, created_at desc);
alter table public.community_feedback enable row level security;
drop policy if exists community_feedback_insert_own on public.community_feedback;
create policy community_feedback_insert_own on public.community_feedback for insert to authenticated with check (user_id=(select auth.uid()));
drop policy if exists community_feedback_select_own_or_admin on public.community_feedback;
create policy community_feedback_select_own_or_admin on public.community_feedback for select to authenticated using (user_id=(select auth.uid()) or (select public.is_annadan_admin()));
grant select, insert on public.community_feedback to authenticated;
