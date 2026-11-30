// Validação das trilhas do IA Expert Guide (formato em tools/ia/LEIAME.md). Usada pelo gerador e pelo teste.
// Uso avulso: node tools/ia/schema.mjs tools/ia/aulas/01-fundamentos.mjs
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { FONTES } from './fontes.mjs';

const NIVEIS = new Set(['Iniciante', 'Intermediário', 'Avançado']);
export const TIPOS_NO = { llm: 'LLM', codigo: 'código', dado: 'dado', pessoa: 'pessoa' };

/** Posição [coluna, linha] de cada nó: a do autor (pos) ou uma serpentina de 3 por linha, que mantém vizinhos lado a lado. */
export function posicoes(d) {
  if (d.nos.every(n => Array.isArray(n.pos))) return Object.fromEntries(d.nos.map(n => [n.id, n.pos]));
  return Object.fromEntries(d.nos.map((n, i) => { const r = Math.floor(i / 3), c = i % 3; return [n.id, [r % 2 ? 2 - c : c, r]]; }));
}
/** Ligações [de, para]: as do autor ou a cadeia na ordem dos nós (mais a volta do último para o segundo, em loops). */
export function ligacoes(d) {
  if (d.ligacoes) return d.ligacoes;
  const l = d.nos.slice(1).map((n, i) => [d.nos[i].id, n.id]);
  if (d.volta && d.nos.length > 2) l.push([d.nos[d.nos.length - 1].id, d.nos[1].id]);
  return l;
}
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RESERVADOS = new Set(['index', 'trilha', 'sobre', 'projetos', 'casos', 'praticar', 'fundamentos', 'prompts', 'agentes', 'producao']);

/** Devolve a lista de erros da trilha. `slugs` = todos os slugs de aula do curso (para conferir prereq e links). */
export function validarTrilha(t, slugs = null) {
  const e = [];
  const ok = (c, m) => { if (!c) e.push(`${t?.id ?? '?'}: ${m}`); };
  ok(t && typeof t === 'object', 'export default ausente');
  if (!t) return e;
  ok(SLUG.test(t.id || ''), 'id inválido');
  ok(/^\d{2}$/.test(t.n || ''), 'n deve ser "01".."99"');
  ok(t.titulo && t.resumo, 'falta titulo/resumo');
  ok(Array.isArray(t.aulas) && t.aulas.length >= 3, 'poucas aulas');
  const fonteOk = (ids, onde) => { for (const f of ids || []) ok(FONTES[f], `${onde}: fonte desconhecida "${f}"`); };
  const linkOk = (html, onde) => {
    for (const [, h] of String(html || '').matchAll(/href="([^"]+)"/g)) {
      if (/^https:\/\//.test(h)) continue;
      const s = h.replace(/\.html(#.*)?$/, '');
      ok(/\.html(#.*)?$/.test(h) && (!slugs || slugs.has(s) || RESERVADOS.has(s)), `${onde}: link interno inválido "${h}"`);
    }
    ok(!/<script|on[a-z]+=|style=/i.test(html || ''), `${onde}: HTML com script/handler/style inline (CSP)`);
    ok(!/—/.test(html || ''), `${onde}: use vírgula ou ponto em vez de travessão`);
  };
  for (const [i, a] of (t.aulas || []).entries()) {
    const onde = a.slug || `aula ${i}`;
    ok(SLUG.test(a.slug || '') && !RESERVADOS.has(a.slug), `${onde}: slug inválido ou reservado`);
    ok(a.titulo, `${onde}: sem titulo`);
    ok(NIVEIS.has(a.nivel), `${onde}: nivel inválido`);
    ok(Number.isInteger(a.min) && a.min >= 5 && a.min <= 25, `${onde}: min fora de 5..25`);
    ok(a.resumo && a.resumo.length <= 160, `${onde}: resumo ausente ou com mais de 160 caracteres`);
    ok(Array.isArray(a.aprender) && a.aprender.length >= 2, `${onde}: aprender precisa de 2+ itens`);
    for (const p of a.prereq || []) ok(!slugs || slugs.has(p), `${onde}: prereq desconhecido "${p}"`);
    const nq = a.diagrama?.quadros?.length || 0;
    if (a.diagrama) {
      const ids = new Set((a.diagrama.nos || []).map(n => n.id));
      ok(ids.size >= 2 && ids.size <= 7, `${onde}: diagrama precisa de 2 a 7 nós`);
      ok(nq >= 2, `${onde}: diagrama precisa de 2+ quadros`);
      for (const q of a.diagrama.quadros || []) { ok(q.legenda, `${onde}: quadro sem legenda`); for (const x of q.ativos || []) ok(ids.has(x), `${onde}: quadro ativa nó inexistente "${x}"`); }
      // palco: tipo de cada nó, grade de até 4 colunas e 3 linhas sem sobreposição, mensagens só em ligações que existem
      for (const n of a.diagrama.nos || []) ok(TIPOS_NO[n.tipo], `${onde}: nó "${n.id}" sem tipo (${Object.keys(TIPOS_NO).join(', ')})`);
      const comPos = (a.diagrama.nos || []).filter(n => n.pos).length;
      ok(comPos === 0 || comPos === ids.size, `${onde}: dê pos a todos os nós ou a nenhum`);
      if (ids.size && !e.some(x => x.startsWith(`${t.id}: ${onde}: nó`))) {
        const pos = Object.values(posicoes(a.diagrama));
        ok(pos.every(([c, r]) => Number.isInteger(c) && Number.isInteger(r) && c >= 0 && c <= 3 && r >= 0 && r <= 2), `${onde}: pos fora da grade (coluna 0..3, linha 0..2)`);
        ok(new Set(pos.map(p => p.join())).size === pos.length, `${onde}: dois nós na mesma posição`);
        const lig = ligacoes(a.diagrama), par = (x, y) => [x, y].sort().join('|');
        for (const [x, y] of lig) ok(ids.has(x) && ids.has(y) && x !== y, `${onde}: ligação inválida ${x} → ${y}`);
        const pares = new Set(lig.map(([x, y]) => par(x, y)));
        for (const q of a.diagrama.quadros || []) {
          const usados = new Set();
          for (const m of q.msgs || []) {
            ok(Array.isArray(m) && m.length === 3 && ids.has(m[0]) && ids.has(m[1]), `${onde}: mensagem inválida ${JSON.stringify(m)}`);
            ok(pares.has(par(m[0], m[1])), `${onde}: mensagem ${m[0]} → ${m[1]} sem ligação entre os dois`);
            ok(typeof m[2] === 'string' && m[2].length >= 2 && m[2].length <= 24 && !/—/.test(m[2]), `${onde}: rótulo de mensagem com 2 a 24 caracteres, sem travessão: "${m[2]}"`);
            ok(!usados.has(par(m[0], m[1])), `${onde}: duas mensagens na mesma ligação no mesmo quadro`);
            usados.add(par(m[0], m[1]));
          }
        }
      }
    }
    ok(Array.isArray(a.passos) && a.passos.length >= 5 && a.passos.length <= 12, `${onde}: precisa de 5 a 12 passos`);
    let chutes = 0;
    for (const [j, p] of (a.passos || []).entries()) {
      const op = `${onde} passo ${j + 1}`;
      ok(p.titulo && p.html && p.chave, `${op}: precisa de titulo, html e chave`);
      linkOk(p.html, op); fonteOk(p.fontes, op);
      if (p.quadro != null) ok(Number.isInteger(p.quadro) && p.quadro >= 0 && p.quadro < nq, `${op}: quadro fora do diagrama`);
      if (p.codigo) ok(p.codigo.titulo && p.codigo.texto, `${op}: codigo precisa de titulo e texto`);
      if (p.chute) { chutes++; ok(p.chute.pergunta && p.chute.opcoes?.length >= 2 && Number.isInteger(p.chute.certa) && p.chute.certa < p.chute.opcoes.length && p.chute.explica, `${op}: chute incompleto`); }
    }
    ok(chutes >= 1, `${onde}: falta um "chute antes de ver"`);
    ok(a.lab && a.lab.titulo && a.lab.html && a.lab.pronto, `${onde}: lab incompleto`);
    if (a.lab) linkOk(a.lab.html, `${onde} lab`);
    ok(Array.isArray(a.perguntas) && a.perguntas.length >= 3, `${onde}: precisa de 3+ perguntas`);
    for (const q of a.perguntas || []) { ok(q.q && q.a, `${onde}: pergunta incompleta`); linkOk(q.a, `${onde} pergunta`); }
    const todas = new Set((a.passos || []).flatMap(p => p.fontes || []));
    ok(todas.size >= 3, `${onde}: cite pelo menos 3 fontes diferentes na aula`);
  }
  ok(Array.isArray(t.pratica) && t.pratica.length >= 5, 'pratica precisa de 5+ exercícios');
  for (const [i, x] of (t.pratica || []).entries()) {
    const onde = `pratica ${i + 1}`;
    ok(['escolha', 'ordem', 'bug'].includes(x.tipo), `${onde}: tipo inválido`);
    ok(x.pergunta && x.explica, `${onde}: falta pergunta/explica`);
    ok(!slugs || slugs.has(x.aula), `${onde}: aula desconhecida "${x.aula}"`);
    if (x.tipo === 'escolha') ok(x.opcoes?.length >= 2 && Number.isInteger(x.certa) && x.certa < x.opcoes.length, `${onde}: escolha incompleta`);
    if (x.tipo === 'ordem') ok(x.itens?.length >= 3, `${onde}: ordem precisa de 3+ itens`);
    if (x.tipo === 'bug') ok(x.linhas?.length >= 3 && Number.isInteger(x.certa) && x.certa < x.linhas.length, `${onde}: bug incompleto`);
  }
  return e;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const t = (await import(pathToFileURL(resolve(process.argv[2])).href)).default;
  const erros = validarTrilha(t);
  if (erros.length) { console.error('FALHOU:\n- ' + erros.join('\n- ')); process.exit(1); }
  console.log(`${t.id}: ${t.aulas.length} aulas, ${t.aulas.reduce((s, a) => s + a.passos.length, 0)} passos, ${t.pratica.length} exercícios. OK`);
}
