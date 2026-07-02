export const QUALIFICACAO_BASE = "/qualificacao";
export const QUALIFICACAO_INICIO = "/qualificacao/inicio";

export function qualificacaoEtapaPath(etapa: number) {
  return `${QUALIFICACAO_BASE}?etapa=${etapa}`;
}

export function isQualificacaoPath(pathname: string | null) {
  if (!pathname) return false;
  return pathname === QUALIFICACAO_BASE || pathname.startsWith(`${QUALIFICACAO_BASE}/`);
}
