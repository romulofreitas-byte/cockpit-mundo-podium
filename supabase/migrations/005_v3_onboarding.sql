-- v3 onboarding: checkpoint etapa + horário de ouro em intervalo

alter table profiles
  add column if not exists onboarding_etapa_atual int not null default 1,
  add column if not exists horario_ouro_inicio time,
  add column if not exists horario_ouro_fim time;
