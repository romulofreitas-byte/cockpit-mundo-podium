export type TransactionType = "entrada" | "saida";
export type TransactionOrigem = "agente" | "manual" | "extrato";
export type StatusConciliacao = "confirmada" | "pendente" | "possivel_duplicata";
export type BankAccountTipo = "corrente" | "poupanca" | "cartao" | "outro";
export type ExtratoFormato = "ofx" | "csv" | "pdf";
export type StagingAction = "import" | "merge" | "skip";
export type StagingGroup = "nova" | "duplicata" | "ignorada";
export type DedupeReason = "fitid" | "strong" | "fuzzy";

export type GoalCategoria =
  | "financeira"
  | "patrimonio"
  | "carreira"
  | "lazer"
  | "saude"
  | "relacionamento"
  | "desenvolvimento"
  | "outro";
export type GoalStatus = "nao_iniciada" | "em_andamento" | "alcancada" | "atrasada";
export type DebtTipo = "bancaria" | "cartao" | "pessoal";
export type DebtStatus = "ativa" | "negociada" | "quitada";
export type HabitTipoRegistro =
  | "simples"
  | "distancia_tempo"
  | "series_carga"
  | "paginas_minutos"
  | "customizado";
export type ActivityEventType =
  | "treino"
  | "transacao"
  | "tarefa"
  | "meta_step"
  | "divida";

export interface BacenBanco {
  codigo: string;
  nome: string;
}

export interface BankAccount {
  id: string;
  nome: string;
  instituicao: string;
  instituicao_codigo?: string | null;
  tipo: BankAccountTipo;
  cor: string;
  ativo: boolean;
}

export interface CreditCard {
  id: string;
  bank_account_id: string;
  apelido: string;
  limite: number;
  dia_fechamento: number;
  dia_vencimento: number;
  cor: string;
}

export interface Transaction {
  id: string;
  tipo: TransactionType;
  valor: number;
  categoria: string;
  descricao: string;
  data: string;
  origem: TransactionOrigem;
  banco_id?: string | null;
  cartao_id?: string | null;
  fingerprint?: string | null;
  fitid?: string | null;
  status_conciliacao: StatusConciliacao;
  raw_extrato?: Record<string, unknown> | null;
  goal_id?: string | null;
}

export interface ExtratoImport {
  id: string;
  banco_id: string;
  arquivo_nome: string;
  formato: ExtratoFormato;
  periodo_inicio?: string;
  periodo_fim?: string;
  total_linhas: number;
  importadas: number;
  duplicatas: number;
  status: string;
  created_at: string;
}

export interface ParsedExtratoLine {
  data: string;
  valor: number;
  tipo: TransactionType;
  descricao: string;
  fitid?: string;
  raw?: Record<string, unknown>;
}

export interface StagingLine {
  id: string;
  group: StagingGroup;
  data: string;
  valor: number;
  tipo: TransactionType;
  descricao: string;
  categoria: string;
  fingerprint: string;
  fitid?: string;
  action: StagingAction;
  matchTransactionId?: string;
  dedupeReason?: DedupeReason;
  raw?: Record<string, unknown>;
}

export interface ImportSummary {
  total: number;
  novas: number;
  duplicatas: number;
  ignoradas: number;
  arquivo_nome: string;
  banco_id: string;
}

export interface Profile {
  nome: string;
  apelido?: string;
  nicho?: string;
  ja_vendeu_cold_call?: boolean;
  acesso_cockpit_vendas: boolean;
  onboarding_completo: boolean;
  onboarding_etapa_atual: number;
  google_agenda_ativo?: boolean;
  horario_ouro?: string;
  horario_ouro_inicio?: string;
  horario_ouro_fim?: string;
  ultima_visita?: string;
}

export interface ProspectingDaily {
  id: string;
  user_id: string;
  data: string;
  discagens: number;
  atendidas: number;
  reunioes: number;
  valor_pipeline: number;
  observacao?: string;
  created_at: string;
  updated_at: string;
}

export interface Budget {
  id: string;
  categoria: string;
  limite: number;
  mes: string;
}

export interface Habit {
  id: string;
  nome: string;
  unidade: string;
  meta_valor: number;
  tipo_registro: HabitTipoRegistro;
  campos_extra?: Record<string, unknown> | null;
  cor: string;
  ordem: number;
  ativo: boolean;
}

export interface HabitLog {
  id: string;
  habit_id: string;
  data: string;
  valor: number;
  detalhes?: Record<string, unknown> | null;
}

export interface Task {
  id: string;
  titulo: string;
  concluida: boolean;
  prioridade: 1 | 2 | 3;
  data: string;
  evento_id?: string | null;
}

export interface GoalActionStep {
  id: string;
  goal_id: string;
  descricao: string;
  concluido: boolean;
  ordem: number;
}

export interface MoodboardItem {
  id: string;
  user_id?: string;
  goal_id?: string | null;
  imagem_url: string;
  texto_legenda?: string;
  posicao_x: number;
  posicao_y: number;
  largura: number;
}

export interface Goal {
  id: string;
  categoria: GoalCategoria;
  titulo: string;
  detalhe_especifico?: string;
  motivo?: string;
  frase_afirmacao?: string;
  prazo: string;
  valor_alvo: number;
  valor_atual: number;
  status: GoalStatus;
  imagem_capa_url?: string | null;
  ordem: number;
  transaction_tag?: string | null;
}

export interface Debt {
  id: string;
  tipo: DebtTipo;
  credor_nome: string;
  valor_total: number;
  valor_pago: number;
  numero_parcelas: number;
  parcelas_pagas: number;
  valor_parcela: number;
  status: DebtStatus;
  estrategia_nota?: string;
  data_inicio: string;
  meta_quitacao: string;
}

export interface Event {
  id: string;
  titulo: string;
  data_hora: string;
  descricao: string;
  local?: string;
  google_event_id?: string | null;
  google_sync_status?: string | null;
}

export interface ActivityEvent {
  id: string;
  data: string;
  tipo: ActivityEventType;
  label: string;
  meta?: Record<string, unknown>;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  created_at: string;
}

export type OnboardingBlock = 1 | 2 | 3 | 4 | 5;

export type OnboardingGoalDraft = {
  categoria: GoalCategoria;
  titulo: string;
  detalhe_especifico: string;
  motivo: string;
  prazo: string;
  valor_alvo: number;
  frase_afirmacao: string;
  imagem_capa_url: string | null;
};

export interface OnboardingState {
  currentBlock: OnboardingBlock;
  skippedBlocks: OnboardingBlock[];
  block1: {
    nome: string;
    apelido: string;
    nicho: string;
    ja_vendeu_cold_call: boolean;
  };
  block2: {
    goals: OnboardingGoalDraft[];
  };
  block3: {
    hasDebts: boolean;
    debts: Omit<Debt, "id" | "valor_pago" | "parcelas_pagas" | "status">[];
    bankAccountIds: string[];
    custoVidaMensal: number;
    creditCardIds: string[];
    horario_ouro: string;
    horario_ouro_inicio: string;
    horario_ouro_fim: string;
  };
  block4: {
    hobbyIds: string[];
    google_agenda_ativo: boolean;
  };
  largadaVista: boolean;
  savedGoalIds: Record<number, string>;
}
