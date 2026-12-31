create table public.designs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  theme text not null,
  spec jsonb not null,
  created_at timestamptz not null default now()
);
alter table public.designs enable row level security;
grant select, insert, delete on public.designs to authenticated;
create policy "own designs" on public.designs for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
