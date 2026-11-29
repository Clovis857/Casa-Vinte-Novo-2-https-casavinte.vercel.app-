export type CardapioDiario = { dia: string; proteinas: string[]; acompanhamentos: string[] };

export const sugestao = {
  proteinas: ["Coxa e sobrecoxa grelhada", "Peito de frango empanado", "Almôndegas de carne", "Fígado acebolado"],
  acompanhamentos: ["Arroz branco", "Arroz de calabresa", "Feijão carioca", "Macarrão", "Farofa", "Purê de batata"],
};

export const executivo = (p: { nome: string; codigo?: string | null }) =>
  p.codigo?.trim().toUpperCase() === "EXE01" || p.nome.trim().toLowerCase() === "executivo da casa";

export function selecaoValida(diario: CardapioDiario | null, proteinas: string[], acomp: string[]) {
  return !!diario && proteinas.length >= 1 && proteinas.length <= 2 && acomp.length <= 4
    && proteinas.every(n => diario.proteinas.includes(n))
    && acomp.every(n => diario.acompanhamentos.includes(n));
}

export function formatarSelecao(nomes: string[], selecao: string[]) {
  return [...new Set(nomes)].filter(n => selecao.includes(n))
    .map(n => selecao.filter(v => v === n).length + "x " + n).join(", ");
}
