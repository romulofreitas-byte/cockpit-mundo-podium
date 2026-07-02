import { NextResponse } from "next/server";
import { buildStagingLines } from "@/lib/finance/dedupe";
import { parseCsv, detectCsvColumns } from "@/lib/finance/parsers/csv";
import { parseOfx } from "@/lib/finance/parsers/ofx";
import type { ExtratoFormato, StagingLine, Transaction } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const formato = (formData.get("formato") as ExtratoFormato) || "ofx";
    const existingJson = formData.get("existing") as string | null;
    const existing: Transaction[] = existingJson ? JSON.parse(existingJson) : [];

    if (!file) {
      return NextResponse.json({ error: "Arquivo obrigatório" }, { status: 400 });
    }

    if (formato === "pdf") {
      return NextResponse.json(
        { error: "PDF em fase posterior. Use OFX ou CSV." },
        { status: 400 }
      );
    }

    const content = await file.text();
    let staging: StagingLine[] = [];

    if (formato === "ofx") {
      const parsed = parseOfx(content);
      staging = buildStagingLines(parsed, existing);
    } else if (formato === "csv") {
      const lines = content.split(/\r?\n/).filter((l) => l.trim());
      const map = detectCsvColumns(lines[0] ?? "");
      if (!map) {
        return NextResponse.json(
          { error: "Não reconheci as colunas do CSV. Confira data, valor e descrição." },
          { status: 400 }
        );
      }
      const parsed = parseCsv(content, map);
      staging = buildStagingLines(parsed, existing);
    }

    return NextResponse.json({
      staging,
      total: staging.length,
      novas: staging.filter((l) => l.group === "nova").length,
      duplicatas: staging.filter((l) => l.group === "duplicata").length,
      ignoradas: staging.filter((l) => l.group === "ignorada").length,
    });
  } catch {
    return NextResponse.json(
      { error: "Falha ao processar o extrato." },
      { status: 500 }
    );
  }
}
