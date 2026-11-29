"use client";

import { useState } from "react";
import { Botao, Modal } from "@/components/ui";
import { supabase } from "@/lib/supabase/client";
import { hojeISO, erroMsg } from "@/lib/format";
import { sugestao } from "@/lib/cardapio-diario";

export function EditorDiario({ aoFechar }: { aoFechar: () => void }) {
  const [dia, setDia] = useState(hojeISO());
  const [p, setP] = useState("");
  const [a, setA] = useState("");
  const [carregado, setCarregado] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const [msg, setMsg] = useState("");
  const linhas = (s: string) => [...new Set(s.split("\n").map(x => x.trim()).filter(Boolean))];

  async function carregar() {
    setOcupado(true); setMsg(""); setCarregado("");
    try {
      const { data, error } = await supabase().from("cardapio_diario").select("*").eq("dia", dia).maybeSingle();
      if (error) throw error;
      setP((data?.proteinas ?? sugestao.proteinas).join("\n"));
      setA((data?.acompanhamentos ?? sugestao.acompanhamentos).join("\n"));
      setCarregado(dia);
      setMsg(data ? "Cardápio carregado." : "Sugestão inicial: revise antes de publicar.");
    } catch (e) { setMsg(erroMsg(e)); } finally { setOcupado(false); }
  }

  async function salvar() {
    if (ocupado || carregado !== dia || !linhas(p).length) return;
    setOcupado(true); setMsg("");
    try {
      const { error } = await supabase().from("cardapio_diario").upsert({ dia, proteinas: linhas(p), acompanhamentos: linhas(a) }, { onConflict: "dia" });
      if (error) throw error;
      setMsg("Cardápio publicado com sucesso.");
    } catch (e) { setMsg(erroMsg(e)); } finally { setOcupado(false); }
  }

  return <Modal aberto aoFechar={aoFechar} titulo="Cardápio do dia — Executivo da Casa">
    <div className="space-y-4">
      <label className="block text-sm font-semibold">Data
        <input type="date" value={dia} disabled={ocupado} onChange={e => { setDia(e.target.value); setCarregado(""); setMsg(""); }} className="mt-1 block w-full rounded-xl border p-3"/>
      </label>
      <Botao disabled={!dia || ocupado} onClick={carregar}>Carregar cardápio da data</Botao>
      {!!dia && carregado === dia && <>
        <label className="block text-sm font-semibold">Proteínas (uma por linha)
          <textarea rows={5} value={p} disabled={ocupado} onChange={e => setP(e.target.value)} className="mt-1 block w-full rounded-xl border p-3"/>
        </label>
        <label className="block text-sm font-semibold">Acompanhamentos (um por linha)
          <textarea rows={6} value={a} disabled={ocupado} onChange={e => setA(e.target.value)} className="mt-1 block w-full rounded-xl border p-3"/>
        </label>
        <Botao disabled={ocupado || !linhas(p).length} onClick={salvar}>Publicar cardápio do dia</Botao>
      </>}
      {msg && <p role="status" className="text-sm text-stone-700">{msg}</p>}
    </div>
  </Modal>;
}
