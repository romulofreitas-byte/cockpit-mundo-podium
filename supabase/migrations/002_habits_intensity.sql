-- Extensão: hábitos quantitativos + logs por intensidade (Comando 5)

alter table habits
  add column if not exists unidade text not null default 'sessão',
  add column if not exists meta_valor numeric not null default 1,
  add column if not exists cor text not null default 'gold',
  add column if not exists ordem int not null default 0;

alter table habit_logs
  add column if not exists valor numeric not null default 0;

-- Migrar dados binários existentes
update habit_logs
set valor = case when concluido then 1 else 0 end
where valor = 0 and concluido is not null;

update habits
set meta_valor = greatest(coalesce(meta_frequencia, 1), 1)
where meta_valor = 1 and meta_frequencia is not null;

alter table habit_logs drop column if exists concluido;
alter table habits drop column if exists meta_frequencia;
