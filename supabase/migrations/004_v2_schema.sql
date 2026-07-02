-- v2 schema: onboarding, metas expandidas, dívidas, Bacen, cartões, hábitos v2

-- Profiles: onboarding
alter table profiles
  add column if not exists onboarding_completo boolean not null default false,
  add column if not exists apelido text,
  add column if not exists nicho text,
  add column if not exists ja_vendeu_cold_call boolean default false,
  add column if not exists google_agenda_ativo boolean default false,
  add column if not exists horario_ouro text;

-- Bacen catalog
create table if not exists bacen_bancos (
  codigo text primary key,
  nome text not null
);

insert into bacen_bancos (codigo, nome) values
  ('260', 'Nu Pagamentos S.A. (Nubank)'),
  ('341', 'Itaú Unibanco S.A.'),
  ('001', 'Banco do Brasil S.A.'),
  ('033', 'Banco Santander (Brasil) S.A.'),
  ('104', 'Caixa Econômica Federal'),
  ('237', 'Banco Bradesco S.A.'),
  ('077', 'Banco Inter S.A.'),
  ('336', 'Banco C6 S.A.'),
  ('212', 'Banco Original S.A.'),
  ('422', 'Banco Safra S.A.')
on conflict (codigo) do nothing;

alter table bank_accounts
  add column if not exists instituicao_codigo text references bacen_bancos(codigo);

-- Credit cards
create table if not exists credit_cards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  bank_account_id uuid references bank_accounts(id) on delete set null,
  apelido text not null,
  limite numeric(12, 2) not null default 0,
  dia_fechamento int not null default 1 check (dia_fechamento between 1 and 31),
  dia_vencimento int not null default 10 check (dia_vencimento between 1 and 31),
  cor text not null default '#F4B71E',
  created_at timestamptz not null default now()
);

alter table transactions
  add column if not exists cartao_id uuid references credit_cards(id) on delete set null,
  add column if not exists goal_id uuid;

-- Goals v2
alter table goals
  add column if not exists categoria text default 'pessoal'
    check (categoria in ('pessoal', 'financeira', 'lazer', 'patrimonio')),
  add column if not exists detalhe_especifico text,
  add column if not exists motivo text,
  add column if not exists frase_afirmacao text,
  add column if not exists status text default 'em_andamento'
    check (status in ('nao_iniciada', 'em_andamento', 'alcancada', 'atrasada')),
  add column if not exists imagem_capa_url text,
  add column if not exists ordem int default 0,
  add column if not exists transaction_tag text;

create table if not exists goal_action_steps (
  id uuid primary key default gen_random_uuid(),
  goal_id uuid not null references goals(id) on delete cascade,
  descricao text not null,
  concluido boolean not null default false,
  ordem int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists moodboard_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  goal_id uuid references goals(id) on delete set null,
  imagem_url text not null,
  texto_legenda text,
  posicao_x numeric not null default 0,
  posicao_y numeric not null default 0,
  largura numeric not null default 200,
  created_at timestamptz not null default now()
);

-- Debts
create table if not exists debts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  tipo text not null check (tipo in ('bancaria', 'cartao', 'pessoal')),
  credor_nome text not null,
  valor_total numeric(12, 2) not null,
  valor_pago numeric(12, 2) not null default 0,
  numero_parcelas int not null default 1,
  parcelas_pagas int not null default 0,
  valor_parcela numeric(12, 2) not null default 0,
  status text not null default 'ativa'
    check (status in ('ativa', 'negociada', 'quitada')),
  estrategia_nota text,
  data_inicio date not null default current_date,
  meta_quitacao date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Habits v2
alter table habits
  add column if not exists tipo_registro text default 'simples'
    check (tipo_registro in ('simples', 'distancia_tempo', 'series_carga', 'paginas_minutos', 'customizado')),
  add column if not exists campos_extra jsonb,
  add column if not exists unidade text default 'sessão',
  add column if not exists meta_valor numeric default 1,
  add column if not exists cor text default '#F4B71E',
  add column if not exists ordem int default 0;

alter table habit_logs
  add column if not exists detalhes jsonb;

-- Tasks + events
alter table tasks
  add column if not exists evento_id uuid references events(id) on delete set null;

alter table events
  add column if not exists local text,
  add column if not exists inicio timestamptz,
  add column if not exists fim timestamptz,
  add column if not exists origem text default 'manual',
  add column if not exists google_event_id text,
  add column if not exists google_sync_status text;

-- RLS
alter table bacen_bancos enable row level security;
alter table credit_cards enable row level security;
alter table goal_action_steps enable row level security;
alter table moodboard_items enable row level security;
alter table debts enable row level security;

create policy bacen_bancos_read on bacen_bancos for select using (true);

create policy credit_cards_own on credit_cards
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy goal_action_steps_own on goal_action_steps
  for all using (
    exists (select 1 from goals g where g.id = goal_id and g.user_id = auth.uid())
  );

create policy moodboard_items_own on moodboard_items
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy debts_own on debts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
