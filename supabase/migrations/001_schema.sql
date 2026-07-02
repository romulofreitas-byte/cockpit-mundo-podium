-- Schema MVP Mundo Pódium — migrations com RLS por user_id

-- Perfis
create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  nome text,
  acesso_cockpit_vendas boolean not null default false,
  created_at timestamptz not null default now()
);

-- Finanças
create type transaction_type as enum ('entrada', 'saida');

create table if not exists transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  tipo transaction_type not null,
  valor numeric(12, 2) not null,
  categoria text not null,
  descricao text,
  data date not null default current_date,
  created_at timestamptz not null default now()
);

create table if not exists budgets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  categoria text not null,
  limite numeric(12, 2) not null,
  mes text not null,
  created_at timestamptz not null default now()
);

-- Hábitos
create table if not exists habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  nome text not null,
  meta_frequencia int not null default 1,
  ativo boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists habit_logs (
  id uuid primary key default gen_random_uuid(),
  habit_id uuid not null references habits(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  data date not null,
  concluido boolean not null default true,
  unique (habit_id, data)
);

-- Tarefas, metas, agenda
create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  titulo text not null,
  concluida boolean not null default false,
  prioridade int not null default 2,
  data date,
  created_at timestamptz not null default now()
);

create table if not exists goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  titulo text not null,
  valor_alvo numeric(12, 2) not null,
  valor_atual numeric(12, 2) not null default 0,
  prazo date,
  created_at timestamptz not null default now()
);

create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  titulo text not null,
  data_hora timestamptz not null,
  descricao text,
  created_at timestamptz not null default now()
);

-- Prospecção (Cockpit de Cold Call — Comando 3)
create table if not exists prospecting_daily (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  data date not null default current_date,
  discagens int not null default 0,
  atendidas int not null default 0,
  reunioes int not null default 0,
  valor_pipeline numeric(14, 2) not null default 0,
  observacao text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, data)
);

-- Histórico do Agente
create table if not exists ai_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null,
  content text not null,
  created_at timestamptz not null default now()
);

-- RLS
alter table profiles enable row level security;
alter table transactions enable row level security;
alter table budgets enable row level security;
alter table habits enable row level security;
alter table habit_logs enable row level security;
alter table tasks enable row level security;
alter table goals enable row level security;
alter table events enable row level security;
alter table prospecting_daily enable row level security;
alter table ai_messages enable row level security;

create policy "profiles_own" on profiles for all using (auth.uid() = user_id);
create policy "transactions_own" on transactions for all using (auth.uid() = user_id);
create policy "budgets_own" on budgets for all using (auth.uid() = user_id);
create policy "habits_own" on habits for all using (auth.uid() = user_id);
create policy "habit_logs_own" on habit_logs for all using (auth.uid() = user_id);
create policy "tasks_own" on tasks for all using (auth.uid() = user_id);
create policy "goals_own" on goals for all using (auth.uid() = user_id);
create policy "events_own" on events for all using (auth.uid() = user_id);
create policy "prospecting_daily_own" on prospecting_daily for all using (auth.uid() = user_id);
create policy "ai_messages_own" on ai_messages for all using (auth.uid() = user_id);
