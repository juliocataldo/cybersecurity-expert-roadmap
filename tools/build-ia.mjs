// Gera o IA Expert Guide (ia/*.html) e o catálogo ia-catalogo.js a partir de tools/ia/ (formato em tools/ia/LEIAME.md).
// Uso: node tools/build-ia.mjs     (depois: node tools/build-busca.mjs; os testes avisam se esquecer)
// As páginas não têm script nem estilo inline (CSP): o comportamento vem de ia-curso.js, e o conteúdo funciona sem JS
// (todos os passos visíveis, respostas em <details>).
import { readFileSync, writeFileSync, readdirSync, unlinkSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { esc } from './markdown-lib.mjs';
import { versionar } from './bump-css.mjs';
import { aplicarSeo } from './seo-lib.mjs';
import { FONTES } from './ia/fontes.mjs';
import { CASOS } from './ia/casos.mjs';
import { validarTrilha, posicoes, ligacoes, TIPOS_NO } from './ia/schema.mjs';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const DIR = join(RAIZ, 'ia');
const SRC = join(RAIZ, 'tools', 'ia');
const CSP = "default-src 'none'; script-src 'self' https://static.cloudflareinsights.com; style-src 'self'; img-src 'self' data:; connect-src 'self' https://cloudflareinsights.com; base-uri 'none'; form-action 'none'";
const ICON = readFileSync(join(RAIZ, 'canivete.html'), 'utf8').split(/\r?\n/).find(l => l.startsWith('<link rel="icon"'));
// rodapé do Cyber (copyright + frase) com o aviso do curso na frente
const FOOT = readFileSync(join(RAIZ, 'canivete.html'), 'utf8').split(/\r?\n/).find(l => l.startsWith('<footer'))
  .replace('<div class="wrap">', '<div class="wrap"><p class="ia-foot">Exemplos com dados sintéticos: a Lumen Pagamentos e os alertas das aulas são inventados. Seu progresso fica só neste navegador (<a href="sobre.html#privacidade">privacidade</a>).</p>');

// ---------- dados ----------
const arquivos = readdirSync(join(SRC, 'aulas')).filter(f => /^\d{2}-.*\.mjs$/.test(f)).sort();
const TRILHAS = [];
for (const f of arquivos) TRILHAS.push((await import(pathToFileURL(join(SRC, 'aulas', f)).href)).default);
const AULAS = TRILHAS.flatMap(t => t.aulas.map(a => ({ ...a, trilha: t })));
const SLUGS = new Set(AULAS.map(a => a.slug));
const erros = TRILHAS.flatMap(t => validarTrilha(t, SLUGS));
if (SLUGS.size !== AULAS.length) erros.push('slug de aula repetido');
for (const c of CASOS) { if (!FONTES[c.fonte]) erros.push(`caso ${c.titulo}: fonte desconhecida`); for (const s of c.aulas) if (!SLUGS.has(s)) erros.push(`caso ${c.titulo}: aula desconhecida ${s}`); }
if (erros.length) { console.error('IA: conteúdo inválido:\n- ' + erros.join('\n- ')); process.exit(1); }

const FONTES_USADAS = new Set(AULAS.flatMap(a => a.passos.flatMap(p => p.fontes || [])));
const PRATICA = TRILHAS.flatMap(t => t.pratica.map((x, i) => ({ ...x, id: `${t.id}-${i + 1}`, trilha: t })));
const fmtMin = AULAS.reduce((s, a) => s + a.min, 0);

// ---------- moldura ----------
const NAV_ITENS = [['./', 'Início'], ['trilha.html', 'Aulas'], ['praticar.html', 'Praticar'], ['casos.html', 'Na prática'], ['projetos.html', 'Projetos'], ['sobre.html', 'Sobre'], ['../', 'Cyber Expert Guide']];
const nav = atual => NAV_ITENS.map(([h, t]) => `    <a href="${h}"${h === atual ? ' aria-current="page"' : ''}>${t}</a>`).join('\n');

function pagina({ arquivo, titulo, descricao, atual, corpo, wrap = 'wrap' }) {
  const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="no-referrer">
<meta name="description" content="${esc(descricao)}">
<title>${esc(titulo)} &middot; IA Expert Guide</title>
${ICON}
<link rel="stylesheet" href="../styles.css">
<script src="../tema.js"></script>
</head>
<body>
<header class="site">
  <a class="wordmark" href="./">IA<span>/</span>EXPERT GUIDE</a>
  <nav aria-label="Seções">
${nav(atual)}
  </nav>
</header>
<main class="${wrap}">
${corpo}
</main>
${FOOT}
<script src="../ia-catalogo.js"></script>
<script src="../ia-curso.js"></script>
</body>
</html>
`;
    const final = versionar(aplicarSeo(html, `ia/${arquivo}`), RAIZ);
  saida.set(arquivo, final);
}

function redireciona(arquivo, para, titulo) {
  saida.set(arquivo, versionar(`<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="no-referrer">
<meta http-equiv="refresh" content="0; url=${para}">
<meta name="description" content="Esta página virou aulas curtas no IA Expert Guide.">
<title>${esc(titulo)} &middot; IA Expert Guide</title>
${ICON}
<link rel="stylesheet" href="../styles.css">
<script src="../tema.js"></script>
</head>
<body>
<main class="wrap"><p class="crumb">Esta página virou aulas curtas: <a href="${para}">continue por aqui</a>.</p></main>
</body>
</html>
`, RAIZ));
}

const saida = new Map();
const link = id => { const f = FONTES[id]; return `<a href="${esc(f.u)}" target="_blank" rel="noopener noreferrer">${esc(f.t)}</a> <span class="mut">(${esc(f.d)})</span>`; };
const codigo = c => `<div class="int-code"><p class="int-code-t">${esc(c.titulo)}</p><pre><code>${esc(c.texto.replace(/^\n+|\s+$/g, ''))}</code></pre></div>`;
const nivelCls = n => ({ 'Iniciante': 'n1', 'Intermediário': 'n2', 'Avançado': 'n3' })[n];

// lista de aulas de uma trilha (usada na home, em trilha.html e na barra lateral)
function listaTrilha(t, { atual = null, compacta = false } = {}) {
  const itens = t.aulas.map((a, i) => {
    const cur = a.slug === atual ? ' aria-current="page"' : '';
    if (compacta) return `<li><a href="${a.slug}.html" data-aula="${a.slug}"${cur}><span class="ia-ck" aria-hidden="true"></span><span>${esc(a.titulo)}</span></a></li>`;
    return `<li><a href="${a.slug}.html" data-aula="${a.slug}"><span class="ia-ck" aria-hidden="true"></span><span class="ia-li-n mono">${t.n}.${i + 1}</span><span class="ia-li-t"><b>${esc(a.titulo)}</b><small>${esc(a.resumo)}</small></span><span class="ia-li-m mono"><span class="ia-nivel ${nivelCls(a.nivel)}">${a.nivel}</span> ${a.min} min</span></a></li>`;
  }).join('\n');
  return `<ol class="${compacta ? 'ia-side-l' : 'ia-lista'}">\n${itens}\n</ol>`;
}

function blocoTrilhas() {
  return TRILHAS.map(t => `    <section class="ia-trilha" id="t-${t.id}" data-trilha="${t.id}">
      <div class="ia-trilha-h"><span class="ia-trilha-n mono">${t.n}</span><div><h2>${esc(t.titulo)}</h2><p>${esc(t.resumo)}</p></div><span class="ia-trilha-p mono" data-prog="${t.id}">${t.aulas.length} aulas · ${t.aulas.reduce((s, a) => s + a.min, 0)} min</span></div>
      ${listaTrilha(t)}
    </section>`).join('\n');
}

// ---------- aula ----------
// ícones dos tipos de nó (SVG inline é permitido pela CSP; nada de style)
const ICONE = {
  llm: '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.4 7.1 7.1 2.4-7.1 2.4-2.4 7.1-2.4-7.1L2.5 12l7.1-2.4z"/></svg>',
  codigo: '<svg viewBox="0 0 24 24"><path d="M9 4.5c-2 0-3 1-3 3V10c0 1.2-.8 2-2 2 1.2 0 2 .8 2 2v2.5c0 2 1 3 3 3M15 4.5c2 0 3 1 3 3V10c0 1.2.8 2 2 2-1.2 0-2 .8-2 2v2.5c0 2-1 3-3 3"/></svg>',
  dado: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="7" ry="2.8"/><path d="M5 6v12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8"/></svg>',
  pessoa: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5c0-4.2 3.4-6.8 7.5-6.8s7.5 2.6 7.5 6.8"/></svg>',
};

// Palco do diagrama: nós numa grade (classes cN/rN, sem estilo inline), ligações e mensagens em data-* para o ia-curso.js
// desenhar as setas e animar. Sem JS: os nós ficam na grade e a versão em texto aparece.
function diagrama(d) {
  const pos = posicoes(d), lig = ligacoes(d);
  const cols = Math.max(...Object.values(pos).map(p => p[0])) + 1, rows = Math.max(...Object.values(pos).map(p => p[1])) + 1;
  const nos = d.nos.map(n => `<div class="ia-n t-${n.tipo} c${pos[n.id][0]} r${pos[n.id][1]}" data-no="${esc(n.id)}"><span class="ia-n-i" aria-hidden="true">${ICONE[n.tipo]}</span><b>${esc(n.rot)}</b>${n.sub ? `<small>${esc(n.sub)}</small>` : ''}</div>`).join('');
  const tipos = Object.keys(TIPOS_NO).filter(t => d.nos.some(n => n.tipo === t));
  const quadros = d.quadros.map(q => `<li data-ativos="${esc((q.ativos || []).join(' '))}"${q.msgs?.length ? ` data-msgs="${esc(JSON.stringify(q.msgs))}"` : ''}>${esc(q.legenda)}</li>`).join('');
  return `<figure class="ia-diag" id="diagrama">
      <figcaption><span class="eyebrow">Diagrama</span> ${esc(d.titulo)}</figcaption>
      <div class="ia-stage g-c${cols} g-r${rows}" data-lig="${esc(JSON.stringify(lig))}" aria-hidden="true">${nos}</div>
      <ul class="ia-tipos" aria-hidden="true">${tipos.map(t => `<li class="t-${t}">${TIPOS_NO[t]}</li>`).join('')}</ul>
      <p class="ia-diag-leg" aria-live="polite"></p>
      <ol class="ia-diag-txt">${quadros}</ol>
    </figure>`;
}

function chute(c, id) {
  return `<div class="ia-chute" data-certa="${c.certa}" id="${id}">
        <p class="ia-chute-k mono">Chute antes de ver</p>
        <p class="ia-chute-q">${esc(c.pergunta)}</p>
        <ol class="ia-chute-op">${c.opcoes.map((o, i) => `<li><button type="button" class="sec" data-i="${i}">${esc(o)}</button></li>`).join('')}</ol>
        <p class="ia-chute-fb" aria-live="polite"></p>
        <details class="ia-chute-r"><summary>Ver a resposta</summary><p><b>${esc(c.opcoes[c.certa])}</b>. ${esc(c.explica)}</p></details>
      </div>`;
}

function aula(a, idx) {
  const t = a.trilha;
  const ant = AULAS[idx - 1], prox = AULAS[idx + 1];
  const passos = a.passos.map((p, i) => `    <section class="ia-passo" id="passo-${i + 1}"${p.quadro != null ? ` data-quadro="${p.quadro}"` : ''}>
      <h2><span class="mono">${String(i + 1).padStart(2, '0')}</span>${esc(p.titulo)}</h2>
      ${p.chute ? chute(p.chute, `chute-${i + 1}`) : ''}
      ${p.html}
      ${p.codigo ? codigo(p.codigo) : ''}
      <p class="ia-chave"><b>Ideia-chave</b> ${esc(p.chave)}</p>
      ${p.fontes?.length ? `<p class="ia-fp"><span>Fontes deste passo:</span> ${p.fontes.map(link).join(' · ')}</p>` : ''}
    </section>`).join('\n');
  const todas = [...new Set(a.passos.flatMap(p => p.fontes || []))];
  const prereq = (a.prereq || []).map(s => AULAS.find(x => x.slug === s)).filter(Boolean);
  const corpo = `<div class="ia-aula">
  <nav class="ia-side" aria-label="Aulas do curso">
    <p class="ia-side-prog mono" data-contador>${AULAS.length} aulas · o progresso fica só neste navegador</p>
    <label class="sr" for="ia-filtro">Filtrar aulas</label>
    <input type="text" id="ia-filtro" class="ia-filtro" placeholder="Filtrar aulas" autocomplete="off" hidden>
${TRILHAS.map(tr => `    <details class="ia-side-t"${tr === t ? ' open' : ''}><summary><span class="mono">${tr.n}</span> ${esc(tr.titulo)}</summary>
    ${listaTrilha(tr, { atual: a.slug, compacta: true })}
    </details>`).join('\n')}
  </nav>
  <article class="prose ia-art" data-aula="${a.slug}">
    <p class="eyebrow"><a href="trilha.html#t-${t.id}">Trilha ${t.n} · ${esc(t.titulo)}</a></p>
    <h1>${esc(a.titulo)}</h1>
    <p class="ia-meta mono"><span class="ia-nivel ${nivelCls(a.nivel)}">${a.nivel}</span> ${a.min} min · ${a.passos.length} passos · aula ${idx + 1} de ${AULAS.length}</p>
    <p class="int-lead">${esc(a.resumo)}</p>
    ${prereq.length ? `<p class="ia-prereq">Ajuda ter visto: ${prereq.map(x => `<a href="${x.slug}.html">${esc(x.titulo)}</a>`).join(', ')}</p>` : ''}
    <div class="ia-aprender"><p class="ia-chute-k mono">Você vai aprender</p><ul>${a.aprender.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="ia-palco${a.diagrama ? '' : ' sem-diag'}">
    ${a.diagrama ? diagrama(a.diagrama) : ''}
    <div class="ia-passos" data-total="${a.passos.length}">
${passos}
    </div>
    </div>
    <section class="ia-lab" id="lab">
      <h2><span class="mono">LAB</span>No laboratório: ${esc(a.lab.titulo)}</h2>
      ${a.lab.html}
      ${(a.lab.codigo || []).map(codigo).join('\n      ')}
      <p class="ia-chave"><b>Pronto quando</b> ${esc(a.lab.pronto)}</p>
    </section>
    <section class="ia-perg" id="perguntas">
      <h2><span class="mono">?</span>Perguntas desta aula</h2>
      <p class="int-hint">Tente responder antes de abrir.</p>
      ${a.perguntas.map(q => `<details class="int-q"><summary>${esc(q.q)}</summary><div>${q.a}</div></details>`).join('\n      ')}
    </section>
    <section class="ia-fontes" id="fontes">
      <h2><span class="mono">${todas.length}</span>Fontes desta aula</h2>
      <ol>${todas.map(id => `<li>${link(id)}</li>`).join('')}</ol>
    </section>
    <div class="ia-fim">
      <button type="button" class="ia-feita" data-feita="${a.slug}" hidden>Marcar aula como feita</button>
      <p class="ia-nav-aulas">${ant ? `<a href="${ant.slug}.html">← ${esc(ant.titulo)}</a>` : '<span></span>'}${prox ? `<a href="${prox.slug}.html">${esc(prox.titulo)} →</a>` : '<a href="praticar.html">Praticar o que aprendeu →</a>'}</p>
    </div>
  </article>
</div>`;
  pagina({ arquivo: `${a.slug}.html`, titulo: a.titulo, descricao: a.resumo, atual: 'trilha.html', corpo, wrap: 'wrap ia-wrap ia-wrap-aula' });
}

// ---------- páginas ----------
function home() {
  const porOnde = [
    ['Quero entender', 'O que é um agente, afinal?', 'A diferença entre chatbot, workflow e agente, e o que o Vigia vai virar ao longo do curso.', AULAS[0]],
    ['Quero saber por que erra', 'Por que a IA inventa coisas?', 'Como o modelo gera texto, por que alucina e o que fazer para errar menos.', AULAS.find(a => a.slug === 'como-o-llm-funciona')],
    ['Quero confiar', 'Dá para confiar num agente?', 'Prompt injection, aprovação humana e evals: o que separa a demo do sistema em produção.', AULAS.find(a => a.slug === 'prompt-injection')],
  ].filter(x => x[3]);
  const corpo = `<section class="hero hero-tech">
    <div class="hero-main">
      <p class="eyebrow mono">// ia-expert-guide</p>
      <h1>Entenda como um agente de IA funciona por dentro, e construa um.</h1>
      <p class="lead">${AULAS.length} aulas curtas, de ${Math.min(...AULAS.map(a => a.min))} a ${Math.max(...AULAS.map(a => a.min))} minutos, em ${TRILHAS.length} trilhas. Cada aula anda passo a passo, com uma ideia-chave por passo, um chute antes de ver a resposta, um diagrama que acompanha o passo (com as mensagens andando pelas setas), laboratório e as fontes de cada afirmação. Um mesmo caso atravessa o curso: o <b>Vigia</b>, assistente que faz a triagem de alertas de segurança de uma fintech fictícia.</p>
      <a class="byline" href="sobre.html"><img src="../assets/julio-mini.webp" width="44" height="44" alt=""><div><b>Por Julio Cataldo</b><span>Head de Segurança, DevOps e SRE · Instrutor universitário</span></div></a>
      <div class="cta">
        <a class="btn" href="${AULAS[0].slug}.html" id="ia-cta">Começar pela aula 1</a>
        <a class="btn sec" href="trilha.html">Ver as trilhas</a>
      </div>
      <div class="stats">
        <div class="stat"><b>${AULAS.length}</b><span>aulas</span></div>
        <div class="stat"><b>${TRILHAS.length}</b><span>trilhas</span></div>
        <div class="stat"><b>${FONTES_USADAS.size}</b><span>fontes citadas</span></div>
        <div class="stat"><b>${CASOS.length}</b><span>casos reais</span></div>
      </div>
    </div>
    <aside class="term" aria-hidden="true">
      <div class="term-bar"><span></span><span></span><span></span></div>
      <pre class="term-body"><span class="term-p">dev@vigia</span>:<span class="term-d">~</span>$ npm run triagem -- ALR-4821
<span class="term-o">[tool] buscar_runbook   "login suspeito" → RB-01</span>
<span class="term-o">[tool] reputacao_ip     203.0.113.7 → ruim</span>
<span class="term-o">[tool] historico_login  3 falhas, 1 sucesso</span>
<span class="term-o">[ok]   severidade alta · conta comprometida?</span>
<span class="term-o">[hitl] bloquear_sessao? aguardando analista</span>
<span class="term-p">dev@vigia</span>:<span class="term-d">~</span>$ npm run eval
<span class="term-o">[ok]   casos-teste.jsonl · 7 injeções, 0 obedecidas</span>
<span class="term-p">dev@vigia</span>:<span class="term-d">~</span>$ <span class="cursor">&#9608;</span></pre>
    </aside>
  </section>
  <section class="sec-g" id="comecar">
    <div class="sec-h"><h2>Por onde começar</h2></div>
    <p class="sec-intro">Escolha pela pergunta que você tem hoje. As aulas seguem uma ordem, mas cada uma diz o que ajuda ter visto antes.</p>
    <div class="cards ia-entradas">
${porOnde.map(([k, h, p, a]) => `      <a class="card" href="${a.slug}.html"><span class="k">${k}</span><h3>${h}</h3><p>${p}</p><span class="go">${esc(a.titulo)} · ${a.min} min →</span></a>`).join('\n')}
    </div>
  </section>
  <section class="sec-g" id="trilhas">
    <div class="sec-h"><h2>As ${TRILHAS.length} trilhas</h2></div>
    <p class="sec-intro ia-prog-geral" data-contador>${AULAS.length} aulas, cerca de ${Math.round(fmtMin / 60)} horas de leitura. Marque as aulas como feitas: o progresso fica só neste navegador.</p>
${blocoTrilhas()}
  </section>
  <section class="sec-g" id="mais">
    <div class="sec-h"><h2>Além das aulas</h2></div>
    <div class="cards">
      <a class="card" href="praticar.html"><span class="k">Praticar</span><h3>Exercícios curtos</h3><p>${PRATICA.length} exercícios para montar e consertar peças de um agente: escolher, ordenar e achar o bug. Um novo destaque por dia.</p><span class="go">Praticar →</span></a>
      <a class="card" href="casos.html"><span class="k">Na prática</span><h3>${CASOS.length} casos reais</h3><p>Quem ganhou, quem errou e quem foi atacado usando IA em produção, com a fonte de cada caso e a aula que ensina a lição.</p><span class="go">Ver os casos →</span></a>
      <a class="card" href="projetos.html"><span class="k">Construir</span><h3>Projetos e ferramentas</h3><p>Seis projetos que somam um portfólio, mais frameworks, bancos vetoriais, labs de segurança e cursos gratuitos.</p><span class="go">Ver projetos →</span></a>
    </div>
  </section>`;
  pagina({ arquivo: 'index.html', titulo: 'Aprenda IA e agentes construindo', descricao: `Curso gratuito em português: ${AULAS.length} aulas curtas sobre LLMs, prompts, ferramentas, RAG, agentes, MCP, segurança e produção, com laboratórios e fontes citadas.`, atual: './', corpo });
}

function trilhasPag() {
  const corpo = `<p class="crumb"><a href="./">← IA</a></p>
  <section class="sec-g ia-trilhas-pag">
    <p class="eyebrow">Aulas</p>
    <h1>As trilhas de IA e agentes</h1>
    <p class="lead">${AULAS.length} aulas em ${TRILHAS.length} trilhas, na ordem em que fazem sentido. Cada aula leva de ${Math.min(...AULAS.map(a => a.min))} a ${Math.max(...AULAS.map(a => a.min))} minutos e termina com um laboratório e perguntas para fixar.</p>
    <p class="ia-prog-geral" data-contador>O progresso fica só neste navegador.</p>
    <label class="sr" for="ia-filtro">Filtrar aulas</label>
    <input type="text" id="ia-filtro" class="ia-filtro" placeholder="Filtrar aulas por nome ou assunto" autocomplete="off" hidden>
${blocoTrilhas()}
  </section>`;
  pagina({ arquivo: 'trilha.html', titulo: 'Aulas e trilhas', descricao: `As ${TRILHAS.length} trilhas do IA Expert Guide: ${TRILHAS.map(t => t.titulo).join(', ')}. ${AULAS.length} aulas curtas, com laboratório e fontes.`, atual: 'trilha.html', corpo });
}

// embaralha de forma estável (mesma ordem a cada build) para a prática de ordenar
function embaralha(arr, semente) {
  const a = arr.map((x, i) => [x, i]); let s = [...semente].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  for (let i = a.length - 1; i > 0; i--) { s = (s * 1103515245 + 12345) >>> 0; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  if (a.every(([, i], k) => i === k)) a.push(a.shift()); // nunca já na ordem certa
  return a;
}

function exercicio(x) {
  const aula = AULAS.find(a => a.slug === x.aula);
  const k = { escolha: 'Escolha', ordem: 'Ponha em ordem', bug: 'Ache o bug' }[x.tipo];
  let miolo = '', resp = '';
  if (x.tipo === 'escolha') {
    miolo = `<ol class="ia-ex-op">${x.opcoes.map((o, i) => `<li><button type="button" class="sec" data-i="${i}">${esc(o)}</button></li>`).join('')}</ol>`;
    resp = `<b>${esc(x.opcoes[x.certa])}</b>.`;
  } else if (x.tipo === 'ordem') {
    miolo = `<ol class="ia-ex-ordem">${embaralha(x.itens, x.id).map(([t, i]) => `<li data-i="${i}"><span>${esc(t)}</span></li>`).join('')}</ol>`;
    resp = `<ol>${x.itens.map(t => `<li>${esc(t)}</li>`).join('')}</ol>`;
  } else {
    miolo = `<ol class="ia-ex-linhas">${x.linhas.map((l, i) => `<li><button type="button" class="sec mono" data-i="${i}">${esc(l) || ' '}</button></li>`).join('')}</ol>`;
    resp = `Linha ${x.certa + 1}: <code>${esc(x.linhas[x.certa])}</code>.`;
  }
  return `<article class="ia-ex" id="ex-${x.id}" data-tipo="${x.tipo}"${x.certa != null ? ` data-certa="${x.certa}"` : ''}>
      <p class="ia-ex-k mono"><span>${k}</span> · <a href="${aula.slug}.html">${esc(aula.titulo)}</a></p>
      <h3>${esc(x.pergunta)}</h3>
      ${miolo}
      <p class="ia-ex-fb" aria-live="polite"></p>
      <details class="ia-ex-r"><summary>Ver a resposta</summary><p>${resp}</p><p>${esc(x.explica)}</p></details>
    </article>`;
}

function praticarPag() {
  const corpo = `<p class="crumb"><a href="./">← IA</a></p>
  <section class="sec-g ia-pratica" id="pratica">
    <p class="eyebrow">Praticar</p>
    <h1>Pratique montando e consertando agentes</h1>
    <p class="lead">${PRATICA.length} exercícios curtos, de três tipos: escolher a saída certa, pôr os passos em ordem e achar a linha com problema. Cada um aponta a aula que ensina o assunto. Sem cadastro: acertos e sequência de dias ficam só neste navegador.</p>
    <p class="ia-prog-geral" data-pratica-prog>Responda para começar a contar.</p>
    <div class="ia-dia" id="exercicio-do-dia" hidden><p class="ia-chute-k mono">Exercício do dia</p><p class="ia-dia-t"></p></div>
${TRILHAS.map(t => `    <section class="ia-ex-t" id="pr-${t.id}">
      <h2><span class="mono">${t.n}</span>${esc(t.titulo)}</h2>
      ${PRATICA.filter(x => x.trilha === t).map(exercicio).join('\n      ')}
    </section>`).join('\n')}
  </section>`;
  pagina({ arquivo: 'praticar.html', titulo: 'Praticar', descricao: `${PRATICA.length} exercícios curtos sobre agentes de IA: escolher, ordenar e achar o bug, com resposta explicada e progresso só no navegador.`, atual: 'praticar.html', corpo });
}

function casosPag() {
  const TIPOS = { resultado: 'Resultado medido', estudo: 'Estudo', falha: 'Falha', ataque: 'Ataque' };
  const corpo = `<p class="crumb"><a href="./">← IA</a></p>
  <section class="sec-g ia-casos" id="casos">
    <p class="eyebrow">Como fazem na prática</p>
    <h1>${CASOS.length} casos reais de IA em produção</h1>
    <p class="lead">Empresas que mediram ganho, sistemas que erraram sozinhos e ataques que exploraram assistentes e agentes. Cada caso traz só o que a fonte diz, com o link, e aponta a aula que ensina a lição. Quando os números vêm do próprio fornecedor, o texto avisa.</p>
    <div class="ia-casos-f" role="group" aria-label="Filtrar casos" hidden>
      <button type="button" class="sec" data-f="" aria-pressed="true">Todos</button>${Object.entries(TIPOS).map(([k, v]) => `<button type="button" class="sec" data-f="${k}" aria-pressed="false">${v}</button>`).join('')}
    </div>
    <div class="cards tools ia-casos-l">
${CASOS.map((c, i) => `      <article class="card tool ia-caso" id="caso-${i + 1}" data-tipo="${c.tipo}">
        <span class="k"><span class="ia-tipo ${c.tipo}">${TIPOS[c.tipo]}</span> ${esc(c.quem)}${c.ano ? ` · ${c.ano}` : ''}</span>
        <h3>${esc(c.titulo)}</h3>
        <p>${esc(c.resumo)}</p>
        <p class="ia-licao"><b>Lição</b> ${esc(c.licao)}</p>
        <p class="ia-caso-a">Aula: ${c.aulas.map(s => `<a href="${s}.html">${esc(AULAS.find(a => a.slug === s).titulo)}</a>`).join(' · ')}</p>
        <p class="ia-caso-f">Fonte: ${link(c.fonte)}</p>
      </article>`).join('\n')}
    </div>
  </section>`;
  pagina({ arquivo: 'casos.html', titulo: 'Como fazem na prática', descricao: `${CASOS.length} casos reais de IA e agentes em produção: resultados medidos, falhas e ataques, com fonte e a lição de cada um.`, atual: 'casos.html', corpo });
}

function fixa(arquivo, titulo, descricao, atual, wrap) {
  pagina({ arquivo, titulo, descricao, atual, corpo: readFileSync(join(SRC, 'paginas', arquivo), 'utf8').trimEnd(), wrap });
}

// ---------- catálogo para o JS (barra de busca ⌘K, progresso) ----------
function catalogo() {
  const c = {
    aulas: AULAS.map(a => ({ s: a.slug, t: a.titulo, r: a.resumo, m: a.min, n: a.nivel, tr: a.trilha.id })),
    trilhas: TRILHAS.map(t => ({ id: t.id, n: t.n, t: t.titulo, aulas: t.aulas.map(a => a.slug) })),
    paginas: [['trilha.html', 'Aulas e trilhas'], ['praticar.html', 'Praticar'], ['casos.html', 'Como fazem na prática'], ['projetos.html', 'Projetos e ferramentas'], ['sobre.html', 'Sobre e privacidade']],
    pratica: PRATICA.map(x => x.id),
  };
  return `/* gerado por tools/build-ia.mjs: não edite à mão */\nwindow.IA_CATALOGO=${JSON.stringify(c)};\n`;
}

// ---------- gera ----------
home(); trilhasPag(); praticarPag(); casosPag();
AULAS.forEach(aula);
fixa('projetos.html', 'Projetos e ferramentas', 'Seis projetos em ordem crescente para montar o Vigia e um portfólio de IA, mais frameworks, bancos vetoriais, avaliação, labs de segurança e cursos gratuitos.', 'projetos.html', 'wrap');
fixa('sobre.html', 'Sobre', 'Quem escreve o IA Expert Guide, por que ele existe e como o site trata a sua privacidade: sem login, sem cookie, progresso só no navegador.', 'sobre.html', 'wrap');
// endereços antigos (guia em páginas longas) apontam para as aulas que herdaram o conteúdo
redireciona('fundamentos.html', 'como-o-llm-funciona.html', 'Fundamentos de LLM');
redireciona('prompts.html', 'instrucoes-do-assistente.html', 'Prompts e contexto');
redireciona('agentes.html', 'ferramentas-e-loop.html', 'Agentes de IA');
redireciona('producao.html', 'evals.html', 'IA em produção');

// --check (usado por tests/validar-ia.mjs): só compara com o que está no disco, sem gravar
if (process.argv.includes('--check')) {
  const lf = s => s.replace(/\r\n/g, '\n');
  const difs = [];
  if (!existsSync(join(RAIZ, 'ia-catalogo.js')) || lf(readFileSync(join(RAIZ, 'ia-catalogo.js'), 'utf8')) !== catalogo()) difs.push('ia-catalogo.js');
  for (const [f, html] of saida) { const p = join(DIR, f); if (!existsSync(p) || lf(readFileSync(p, 'utf8')) !== versionar(html, RAIZ)) difs.push(`ia/${f}`); }
  for (const f of readdirSync(DIR).filter(f => f.endsWith('.html') && !saida.has(f))) difs.push(`ia/${f} (sobrando)`);
  if (difs.length) { console.error(`IA desatualizado (rode node tools/build-ia.mjs):\n- ${difs.slice(0, 15).join('\n- ')}`); process.exit(1); }
  console.log(`IA: ${saida.size} páginas e o catálogo em dia com tools/ia/`);
  process.exit(0);
}

if (!existsSync(DIR)) mkdirSync(DIR);
for (const f of readdirSync(DIR).filter(f => f.endsWith('.html') && !saida.has(f))) { unlinkSync(join(DIR, f)); console.log(`removida: ia/${f}`); }
writeFileSync(join(RAIZ, 'ia-catalogo.js'), catalogo());
// grava já com a versão do catálogo recém-escrito (o hash dele entra no ?v= das páginas)
for (const [f, html] of saida) writeFileSync(join(DIR, f), versionar(html, RAIZ));
console.log(`IA: ${AULAS.length} aulas em ${TRILHAS.length} trilhas, ${AULAS.reduce((s, a) => s + a.passos.length, 0)} passos, ${PRATICA.length} exercícios, ${CASOS.length} casos, ${FONTES_USADAS.size} fontes citadas; ${saida.size} páginas`);
