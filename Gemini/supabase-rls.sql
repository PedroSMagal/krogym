-- KROGYM — Esquema opcional para Supabase (Plano Gratuito) com Row Level Security (LGPD)
create table if not exists public.krogym_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Atleta',
  goal text default 'hipertrofia',
  level text default 'Intermediário',
  days_per_week int default 4,
  updated_at timestamptz default now()
);

create table if not exists public.krogym_state_backups (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null,
  updated_at timestamptz default now()
);

create table if not exists public.krogym_shared_workouts (
  code text primary key,
  owner_id uuid references auth.users(id) on delete cascade,
  note text,
  workout jsonb not null,
  allow_forward boolean default true,
  expires_at timestamptz,
  created_at timestamptz default now()
);

-- Segurança obrigatória: cada usuário acessa apenas seus próprios dados
alter table public.krogym_profiles enable row level security;
alter table public.krogym_state_backups enable row level security;
alter table public.krogym_shared_workouts enable row level security;

create policy "Dono le/edita seu perfil" on public.krogym_profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "Dono le/edita seus backups" on public.krogym_state_backups
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Qualquer logado le treino compartilhado valido" on public.krogym_shared_workouts
  for select using (expires_at is null or expires_at > now());

create policy "Dono cria/apaga seu treino compartilhado" on public.krogym_shared_workouts
  for insert with check (auth.uid() = owner_id);
create policy "Dono remove seu link" on public.krogym_shared_workouts
  for delete using (auth.uid() = owner_id);
