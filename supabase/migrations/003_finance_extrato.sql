-- Finanças: extrato, contas bancárias, dedupe (Comando 6)

create table if not exists bank_accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  nome text not null,
  instituicao text not null,
  tipo text not null default 'corrente' check (tipo in ('corrente', 'poupanca', 'cartao', 'outro')),
  cor text not null default '#F4B71E',
  ativo boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists extrato_imports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  banco_id uuid references bank_accounts(id) on delete set null,
  arquivo_nome text not null,
  formato text not null check (formato in ('ofx', 'csv', 'pdf')),
  periodo_inicio date,
  periodo_fim date,
  total_linhas int not null default 0,
  importadas int not null default 0,
  duplicatas int not null default 0,
  status text not null default 'pendente',
  created_at timestamptz not null default now()
);

alter table transactions
  add column if not exists origem text not null default 'manual'
    check (origem in ('agente', 'manual', 'extrato')),
  add column if not exists banco_id uuid references bank_accounts(id) on delete set null,
  add column if not exists fingerprint text,
  add column if not exists fitid text,
  add column if not exists status_conciliacao text not null default 'confirmada'
    check (status_conciliacao in ('confirmada', 'pendente', 'possivel_duplicata')),
  add column if not exists raw_extrato jsonb;

create index if not exists transactions_fingerprint_idx on transactions (user_id, fingerprint);
create index if not exists transactions_fitid_idx on transactions (user_id, fitid) where fitid is not null;

alter table bank_accounts enable row level security;
alter table extrato_imports enable row level security;

create policy bank_accounts_own on bank_accounts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy extrato_imports_own on extrato_imports
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
