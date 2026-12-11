-- Viral Factory AI: esquema inicial PostgreSQL/Supabase
create extension if not exists pgcrypto;
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'customer' check (role in ('customer','admin')),
  plan_code text not null default 'free',
  created_at timestamptz not null default now()
);
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  provider text not null,
  provider_customer_id text,
  provider_subscription_id text unique,
  status text not null default 'pending',
  plan_code text not null,
  current_period_start timestamptz,
  current_period_end timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists public.influencers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  reference_image_path text,
  identity_prompt text,
  created_at timestamptz not null default now()
);
create table if not exists public.generations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('image','video')),
  status text not null default 'queued',
  input_prompt text,
  output_path text,
  provider text,
  provider_job_id text,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '24 hours')
);
create table if not exists public.usage_daily (
  user_id uuid not null references auth.users(id) on delete cascade,
  usage_date date not null default current_date,
  video_count integer not null default 0 check (video_count >= 0),
  primary key(user_id, usage_date)
);
create table if not exists public.marketplace_products (
  id uuid primary key default gen_random_uuid(),
  marketplace text not null check (marketplace in ('shopee','tiktok_shop','mercado_livre')),
  external_id text,
  title text not null,
  product_url text,
  image_url text,
  ranking_type text,
  ranking_position integer,
  observed_at timestamptz not null default now(),
  source_note text
);
alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.influencers enable row level security;
alter table public.generations enable row level security;
alter table public.usage_daily enable row level security;
alter table public.marketplace_products enable row level security;
create policy "profiles own read" on public.profiles for select using (auth.uid() = id);
create policy "profiles own update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "subscriptions own read" on public.subscriptions for select using (auth.uid() = user_id);
create policy "influencers own all" on public.influencers for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "generations own all" on public.generations for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "usage own read" on public.usage_daily for select using (auth.uid() = user_id);
create policy "products public read" on public.marketplace_products for select using (true);
-- IMPORTANTE: não conceder escrita em subscriptions/usage_daily ao navegador.
-- Alterações de plano e reservas de geração devem ocorrer em funções server-side transacionais.
