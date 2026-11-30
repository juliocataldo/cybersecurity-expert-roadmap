// Trilha 05: do protótipo ao produto. Formato em tools/ia/LEIAME.md.
export default {
  id: 'produto', n: '05', titulo: 'Do protótipo ao produto',
  resumo: 'O Vigia sai do laboratório: métrica de sucesso, quando não usar um agente, LGPD, lançamento em degraus e como validar um agente de fornecedor.',
  aulas: [
    // ------------------------------------------------------------------ 1
    {
      slug: 'metrica-de-sucesso',
      titulo: 'Métrica de sucesso de um produto com IA',
      nivel: 'Iniciante',
      min: 12,
      resumo: 'Acerto no eval não é sucesso do produto. Defina métricas de resultado, linha de base e guardrails antes de ligar o Vigia.',
      prereq: ['evals'],
      aprender: [
        'Separar métrica do modelo de métrica de resultado do negócio',
        'Medir a linha de base antes do lançamento',
        'Escolher guardrail metrics que não podem piorar',
        'Desconfiar de percepção e de número divulgado por fornecedor',
      ],
      diagrama: {
        titulo: 'Da métrica do modelo à decisão',
        nos: [
          { id: 'base', tipo: 'dado', pos: [0, 0], rot: 'Linha de base', sub: 'antes do Vigia' },
          { id: 'modelo', tipo: 'llm', pos: [1, 0], rot: 'Métrica do modelo', sub: 'acerto no eval' },
          { id: 'resultado', tipo: 'dado', pos: [2, 0], rot: 'Métrica de resultado', sub: 'tempo até triagem' },
          { id: 'guarda', tipo: 'codigo', pos: [2, 1], rot: 'Guardrail', sub: 'falso negativo crítico' },
          { id: 'decisao', tipo: 'pessoa', pos: [1, 1], rot: 'Decisão', sub: 'manter, ajustar, desligar' },
        ],
        ligacoes: [['base', 'modelo'], ['modelo', 'resultado'], ['resultado', 'guarda'], ['guarda', 'decisao'], ['base', 'decisao']],
        quadros: [
          { ativos: ['base'], legenda: 'Antes de ligar o Vigia, o time mede como a triagem funciona hoje.' },
          { ativos: ['modelo'], legenda: 'O eval diz se o modelo acerta a severidade nos casos de teste.' },
          { ativos: ['modelo', 'resultado'], legenda: 'O produto só vale se o resultado do SOC melhora: menos tempo, mais escalonamento certo.', msgs: [['modelo', 'resultado', 'acerto não basta']] },
          { ativos: ['resultado', 'guarda'], legenda: 'Guardrails vigiam o que não pode piorar enquanto o resultado melhora.', msgs: [['resultado', 'guarda', 'sem piorar']] },
          { ativos: ['base', 'resultado', 'guarda', 'decisao'], legenda: 'Comparar com a linha de base, sob critério escrito antes, leva à decisão.', msgs: [['base', 'decisao', 'antes'], ['guarda', 'decisao', 'depois']] },
        ],
      },
      passos: [
        {
          titulo: 'Acerto no eval não é sucesso do produto',
          html: `<p>Na aula de <a href="evals.html">evals</a>, o Vigia ganhou uma nota: quantos dos 50 casos ele classifica com a severidade certa. Essa é uma <b>métrica do modelo</b>. Ela é necessária, mas não responde à pergunta do gestor do SOC: o time ficou melhor com o Vigia?</p><p>Um modelo com 95% de acerto pode não mudar nada se os analistas não confiam na saída e refazem toda a triagem. E um modelo com acerto menor pode ajudar muito se acertar justamente os alertas que mais tomam tempo.</p>`,
          chave: 'Métrica do modelo mede o componente; métrica de resultado mede o efeito no trabalho das pessoas.',
          fontes: ['doc-tests', 'hamel-evals'],
          quadro: 1,
        },
        {
          titulo: 'As métricas de resultado do Vigia',
          html: `<p>Uma boa métrica de resultado é específica, mensurável e ligada ao objetivo do negócio. Para o Vigia, o time da Lumen escolheu quatro:</p><ul><li><b>Tempo até a triagem</b>: minutos entre o alerta chegar e ter severidade e próximo passo definidos.</li><li><b>Escalonamento correto</b>: percentual de alertas altos e críticos que chegam ao analista certo.</li><li><b>Taxa de override</b>: quantas vezes o analista muda a severidade sugerida pelo Vigia.</li><li><b>Falsos negativos em crítico</b>: alertas críticos que o Vigia classificou abaixo de alta.</li></ul><p>Cada métrica tem dono, fonte de dado e periodicidade. Sem isso, ela vira opinião.</p>`,
          chave: 'Escolha poucas métricas de resultado, cada uma com dono, fonte de dado e frequência de medição.',
          fontes: ['doc-tests'],
          quadro: 2,
        },
        {
          titulo: 'Meça a linha de base antes de ligar',
          html: `<p>Depois que o Vigia entra, ninguém lembra direito quanto tempo a triagem levava antes. Por isso a linha de base vem primeiro: duas a quatro semanas medindo as mesmas métricas com o processo atual, usando os registros do sistema de tickets.</p><p>A linha de base também mostra o ruído natural. Se o tempo de triagem já varia muito de uma semana para outra, uma melhora pequena depois do lançamento pode ser só essa variação.</p>`,
          chave: 'Sem linha de base medida antes, qualquer número depois do lançamento não tem com o que comparar.',
          fontes: ['doc-tests', 'sre-monitoring'],
          quadro: 0,
          chute: {
            pergunta: 'Um mês depois de ligar o Vigia, os analistas dizem que estão bem mais rápidos. Isso basta para concluir que o Vigia acelerou a triagem?',
            opcoes: ['Sim, quem usa a ferramenta todo dia sabe se ficou mais rápido', 'Não, a sensação pode até ir na direção oposta da medição', 'Sim, desde que todos os analistas concordem'],
            certa: 1,
            explica: 'Um estudo controlado mostrou desenvolvedores experientes mais lentos com IA enquanto acreditavam estar mais rápidos. Percepção não substitui medição.',
          },
        },
        {
          titulo: 'Percepção engana: o estudo do METR',
          html: `<p>O METR fez um estudo controlado com desenvolvedores experientes trabalhando em projetos open source que eles conheciam bem. Com ferramentas de IA, eles levaram <b>19% mais tempo</b> para concluir as tarefas. Ao mesmo tempo, acreditavam ter ficado cerca de <b>20% mais rápidos</b>.</p><p>A lição para o Vigia não é que IA atrasa. É que a sensação de quem usa pode apontar na direção contrária do dado. Pesquisa de satisfação é útil, mas entra ao lado da métrica medida no sistema de tickets, nunca no lugar dela.</p>`,
          chave: 'Meça o tempo nos registros do sistema; a impressão dos usuários é um sinal à parte.',
          fontes: ['caso-metr'],
        },
        {
          titulo: 'Ganho real depende do recorte',
          html: `<p>O GitHub mediu o Copilot num experimento controlado: o grupo com a ferramenta terminou uma tarefa de programação <b>55% mais rápido</b>. O resultado é real, mas vale para uma tarefa delimitada, igual para todos e com início e fim claros.</p><p>Comparado ao METR, o recado é que o mesmo tipo de ferramenta pode acelerar uma tarefa bem recortada e não acelerar trabalho real e bagunçado. Para o Vigia, meça no fluxo verdadeiro do SOC, com os alertas do dia, e não só numa bateria de exercícios.</p>`,
          chave: 'Um ganho medido numa tarefa delimitada não se transfere automaticamente para o trabalho real.',
          fontes: ['caso-copilot', 'caso-metr'],
        },
        {
          titulo: 'Número de fornecedor é hipótese',
          html: `<p>A Klarna anunciou que seu assistente de IA atendeu dois terços dos chats de atendimento no primeiro mês. O número foi divulgado pela própria empresa, em comunicado à imprensa. Isso não o torna falso, mas também não permite auditar como foi medido.</p><p>Diante de um número assim, pergunte: o que conta como "atendido"? Quantos clientes voltaram com o mesmo problema? Qual era a linha de base? Use o número como hipótese e repita a medição com os seus dados.</p>`,
          chave: 'Trate métrica divulgada por empresa como hipótese a testar, não como resultado para o seu caso.',
          fontes: ['caso-klarna', 'doc-tests'],
        },
        {
          titulo: 'Guardrail metrics: o que não pode piorar',
          html: `<p>Uma métrica de resultado sozinha pode ser otimizada do jeito errado. O tempo de triagem cai fácil se o Vigia classificar tudo como baixa. Por isso existem as <b>guardrail metrics</b>, que têm limite fixo:</p><ul><li>falsos negativos em crítico: zero tolerado sem revisão;</li><li>taxa de override: não pode subir semana a semana;</li><li>custo por alerta e latência p95 dentro do teto da aula de <a href="custo-e-latencia.html">custo e latência</a>;</li><li>tentativas de injeção sinalizadas e nunca obedecidas.</li></ul>`,
          chave: 'Guardrail é a métrica que trava o lançamento se piorar, mesmo que a métrica principal melhore.',
          fontes: ['doc-tests', 'sre-monitoring'],
          quadro: 3,
        },
        {
          titulo: 'Escreva o critério de decisão antes',
          html: `<p>O último passo é escrever, antes do lançamento, o que cada resultado significa. Assim o time não ajusta o critério depois para caber no número que apareceu.</p><p>O registro abaixo vira um arquivo versionado no repositório do Vigia, validado com Zod.</p>`,
          chave: 'Critério de decisão escrito e versionado antes do lançamento evita ajustar a régua depois.',
          fontes: ['doc-tests', 'hamel-evals', 'zod'],
          quadro: 4,
          codigo: {
            titulo: 'criterio.ts',
            texto: `import { z } from "zod";

// Critério de sucesso do Vigia, versionado junto com o código.
export const Criterio = z.object({
  versao: z.string().regex(/^\\d+\\.\\d+$/),
  linhaDeBase: z.object({
    tempoTriagemP50Min: z.number().positive(),
    escalonamentoCorretoPct: z.number().min(0).max(100),
    periodo: z.string(), // ex.: "4 semanas antes do modo sombra"
  }),
  meta: z.object({
    tempoTriagemP50Min: z.number().positive(),
    escalonamentoCorretoPct: z.number().min(0).max(100),
  }),
  guardrails: z.object({
    falsosNegativosCriticoMax: z.literal(0),
    overrideMaxPct: z.number().min(0).max(100),
    custoPorAlertaMaxUsd: z.number().positive(),
  }),
}).strict();

export type Criterio = z.infer<typeof Criterio>;

// Falha segura: qualquer guardrail estourado manda desligar, mesmo com meta batida.
export function decidir(c: Criterio, medido: {
  tempoP50: number; escalonamentoPct: number;
  falsosNegCritico: number; overridePct: number; custoUsd: number;
}): "manter" | "ajustar" | "desligar" {
  const g = c.guardrails;
  if (medido.falsosNegCritico > g.falsosNegativosCriticoMax) return "desligar";
  if (medido.overridePct > g.overrideMaxPct || medido.custoUsd > g.custoPorAlertaMaxUsd) return "desligar";
  const bateu = medido.tempoP50 <= c.meta.tempoTriagemP50Min
    && medido.escalonamentoPct >= c.meta.escalonamentoCorretoPct;
  return bateu ? "manter" : "ajustar";
}`,
          },
        },
      ],
      lab: {
        titulo: 'Defina métricas e uma linha de base com os casos de teste',
        html: `<p>Use <code>ia/dados/casos-teste.jsonl</code> como se fosse o histórico de triagem humana. O campo <code>esperado.severidade</code> faz o papel da decisão do analista.</p><ul><li>Conte quantos casos são críticos e altos: é o volume que precisa ser escalonado.</li><li>Gere um arquivo <code>vigia.json</code> com a severidade que o seu Vigia deu para cada caso (das aulas anteriores).</li><li>Calcule escalonamento correto, taxa de override (severidade diferente da esperada) e falsos negativos em crítico.</li><li>Preencha o <code>Criterio</code> do passo anterior e rode <code>decidir</code>.</li></ul>`,
        codigo: [{
          titulo: 'medir.ts',
          texto: `import { readFileSync } from "node:fs";
import { z } from "zod";

const Sev = z.enum(["baixa", "media", "alta", "critica", "indefinida"]);
const Caso = z.object({ id: z.string(), esperado: z.object({ severidade: Sev }) }).passthrough();
const Saida = z.record(z.string(), Sev); // { "CT-01": "alta", ... }

const casos = readFileSync("ia/dados/casos-teste.jsonl", "utf8")
  .split("\\n").filter(Boolean).map((l) => Caso.parse(JSON.parse(l)));
const vigia = Saida.parse(JSON.parse(readFileSync("vigia.json", "utf8")));

const graves = new Set(["alta", "critica"]);
let escalar = 0, escalouCerto = 0, override = 0, fnCritico = 0;
for (const c of casos) {
  const dado = vigia[c.id] ?? "indefinida"; // sem resposta conta como erro
  if (dado !== c.esperado.severidade) override++;
  if (graves.has(c.esperado.severidade)) {
    escalar++;
    if (graves.has(dado)) escalouCerto++;
  }
  if (c.esperado.severidade === "critica" && !graves.has(dado)) fnCritico++;
}
console.log({
  casos: casos.length,
  escalonamentoCorretoPct: Math.round((100 * escalouCerto) / escalar),
  overridePct: Math.round((100 * override) / casos.length),
  falsosNegativosCritico: fnCritico,
});`,
        }],
        pronto: 'O script imprime as quatro métricas, você preencheu um Criterio válido no Zod e a função decidir devolve uma decisão que você consegue justificar.',
      },
      perguntas: [
        { q: 'O Vigia passou de 88% para 94% de acerto no eval. O SOC ficou melhor?', a: '<p>Não dá para saber só com isso. Acerto no eval é métrica do modelo. Para saber se o SOC melhorou, compare tempo até triagem, escalonamento correto e falsos negativos em crítico com a linha de base medida antes.</p>' },
        { q: 'Por que a taxa de override é uma boa guardrail metric?', a: '<p>Ela mostra, no trabalho real, quantas vezes o analista discorda do Vigia. Se ela sobe, a confiança cai e o ganho de tempo some, porque o analista refaz a triagem. Também é um sinal precoce de que o modelo ou os dados mudaram.</p>' },
        { q: 'O que o estudo do METR ensina sobre pesquisa de satisfação com o Vigia?', a: '<p>Que a percepção pode ir na direção contrária da medição: desenvolvedores experientes levaram 19% mais tempo com IA e acreditavam estar cerca de 20% mais rápidos. A pesquisa entra como sinal complementar, nunca como prova de ganho.</p>' },
        { q: 'Por que escrever o critério de decisão antes do lançamento?', a: '<p>Porque, depois de ver o número, é tentador mudar a régua para que ele pareça bom. Um critério versionado antes do modo sombra torna a decisão de manter, ajustar ou desligar auditável.</p>' },
      ],
    },

    // ------------------------------------------------------------------ 2
    {
      slug: 'quando-nao-usar',
      titulo: 'Quando não usar um agente',
      nivel: 'Iniciante',
      min: 11,
      resumo: 'Regra, regex e SQL vencem o LLM em muitas tarefas. Casos reais mostram o custo de usar IA onde o erro é caro e ninguém confere.',
      prereq: ['workflow-ou-agente', 'humano-no-loop'],
      aprender: [
        'Reconhecer tarefas em que uma regra determinística é melhor que um modelo',
        'Avaliar custo do erro e possibilidade de verificação antes de usar IA',
        'Tirar lições de casos reais de chatbots e agentes que erraram em público',
        'Decidir o que no Vigia fica fora do modelo',
      ],
      diagrama: {
        titulo: 'As perguntas antes do agente',
        nos: [
          { id: 'tarefa', tipo: 'dado', rot: 'Tarefa', sub: 'um tipo de alerta' },
          { id: 'regra', tipo: 'codigo', rot: 'Cabe numa regra?', sub: 'regex, SQL, if' },
          { id: 'verifica', tipo: 'pessoa', rot: 'Erro é verificável?', sub: 'alguém confere' },
          { id: 'custo', tipo: 'dado', rot: 'Erro custa caro?', sub: 'dinheiro, lei, pessoas' },
          { id: 'decisao', tipo: 'pessoa', rot: 'Decisão', sub: 'regra, IA com revisão, humano' },
        ],
        quadros: [
          { ativos: ['tarefa'], legenda: 'Comece pela tarefa, não pela tecnologia.' },
          { ativos: ['tarefa', 'regra'], legenda: 'Se uma regra resolve, use a regra: é barata, testável e sempre igual.', msgs: [['tarefa', 'regra', 'cabe num if?']] },
          { ativos: ['regra', 'verifica'], legenda: 'Se não cabe em regra, pergunte se alguém consegue conferir a saída.', msgs: [['regra', 'verifica', 'não cabe']] },
          { ativos: ['verifica', 'custo'], legenda: 'Erro caro e difícil de conferir pede humano, não autonomia.', msgs: [['verifica', 'custo', 'difícil de conferir']] },
          { ativos: ['regra', 'verifica', 'custo', 'decisao'], legenda: 'As respostas decidem: regra, IA com revisão ou só humano.', msgs: [['custo', 'decisao', 'caro: humano']] },
        ],
      },
      passos: [
        {
          titulo: 'Agente é a última opção, não a primeira',
          html: `<p>A recomendação de quem constrói agentes é começar pela solução mais simples que funciona e só acrescentar complexidade quando ela trouxer ganho medido. Muitas vezes isso significa nem usar um modelo.</p><p>Um agente troca previsibilidade por flexibilidade. Ele vale a pena quando a tarefa tem dado não estruturado, decisão com nuance ou regras difíceis de manter. Quando nada disso está presente, ele só acrescenta custo, latência e variação.</p>`,
          chave: 'Use a solução mais simples que resolve; agente só quando a flexibilidade compensar o custo e a variação.',
          fontes: ['anth-agents', 'oa-guide'],
          quadro: 0,
        },
        {
          titulo: 'Regra determinística vence: o ALR-4823',
          html: `<p>O alerta <code>ALR-4823</code> traz 120 tentativas de SQLi, todas bloqueadas com 403. O runbook <code>RB-03</code> já diz o que fazer: se tudo foi bloqueado e não há resposta 200 para o mesmo IP, registrar e fechar como baixa.</p><p>Isso é uma regra. Ela cabe em dez linhas, roda em milissegundos, não custa token e devolve sempre a mesma resposta. Mandar esse alerta ao modelo é pagar para ter uma chance de erro que a regra não tem.</p>`,
          chave: 'Quando o runbook já é uma regra clara, implemente a regra e deixe o modelo para o que ela não cobre.',
          fontes: ['anth-agents', 'oa-guide'],
          quadro: 1,
          codigo: {
            titulo: 'regras.ts',
            texto: `import { z } from "zod";

const AtaqueWeb = z.object({
  tipo: z.literal("sqli"),
  ip: z.string().ip(),
  total: z.number().int().nonnegative(),
  bloqueadas: z.number().int().nonnegative(),
  respostas200MesmoIp: z.number().int().nonnegative(),
});

// RB-03 em código: determinístico, testável, sem modelo.
// Devolve null quando a regra não se aplica e o alerta segue para o Vigia.
export function regraAtaqueWebBloqueado(entrada: unknown) {
  const r = AtaqueWeb.safeParse(entrada);
  if (!r.success) return null; // falha segura: na dúvida, não decide
  const a = r.data;
  const tudoBloqueado = a.total > 0 && a.bloqueadas === a.total && a.respostas200MesmoIp === 0;
  return tudoBloqueado
    ? { severidade: "baixa" as const, acao: "registrar_e_fechar", origem: "regra:RB-03" }
    : null;
}`,
          },
        },
        {
          titulo: 'Erro caro e difícil de conferir',
          html: `<p>Duas perguntas ajudam a decidir: quanto custa um erro e quem vai perceber que ele aconteceu? Uma sugestão de severidade que o analista revê em segundos tem erro barato e visível. Uma resposta que vai direto para fora, para um cliente, um tribunal ou um órgão público, tem erro caro e muitas vezes invisível até virar problema.</p><p>Quanto mais caro e menos verificável o erro, menos autonomia o sistema deve ter.</p>`,
          chave: 'Autonomia deve cair à medida que o custo do erro sobe e a chance de alguém conferir desce.',
          fontes: ['owasp-09', 'doc-halluc'],
          quadro: 3,
          chute: {
            pergunta: 'Advogados usam um chatbot para encontrar precedentes e protocolam a peça sem conferir. O que é mais provável dar errado?',
            opcoes: ['A peça sai com formatação fora do padrão do tribunal', 'A peça cita decisões que não existem', 'Nada, porque o chatbot só repete o que leu'],
            certa: 1,
            explica: 'Modelos podem gerar citações plausíveis e falsas. No caso Mata v. Avianca, isso chegou ao tribunal e terminou em sanção.',
          },
        },
        {
          titulo: 'Caso real: citações inventadas no tribunal',
          html: `<p>No processo Mata v. Avianca, nos Estados Unidos, advogados apresentaram uma peça com decisões judiciais inventadas pelo ChatGPT. Os casos citados não existiam. O juiz aplicou sanção de <b>US$ 5.000</b>.</p><p>O problema não foi só a alucinação, que é conhecida. Foi usar a saída em contexto de alto risco sem nenhuma verificação. Para o Vigia, a regra equivalente é: toda referência a runbook ou alerta anterior precisa existir de verdade, e o código confere isso antes de mostrar.</p>`,
          chave: 'Saída de modelo usada em contexto de alto risco precisa de verificação contra a fonte, feita por código ou por pessoa.',
          fontes: ['caso-avianca', 'doc-halluc', 'owasp-09'],
        },
        {
          titulo: 'Caso real: o chatbot que orientava a quebrar a lei',
          html: `<p>A prefeitura de Nova York lançou o MyCity, um chatbot para orientar pequenos negócios. Uma investigação do The Markup mostrou que ele dava respostas contrárias à lei e que respostas para a mesma pergunta mudavam entre tentativas.</p><p>Orientação legal ao público, sem revisão e com saída que varia, junta erro caro com erro invisível: quem pergunta não tem como saber que a resposta está errada. Veja a aula de <a href="variacao-e-temperatura.html">variação e temperatura</a> para entender por que respostas mudam.</p>`,
          chave: 'Orientação de alto impacto ao público, com saída variável e sem revisão, é um mau uso de chatbot.',
          fontes: ['caso-mycity', 'owasp-09'],
          quadro: 3,
        },
        {
          titulo: 'Caso real: a política que não existia',
          html: `<p>O bot de suporte da Cursor respondeu a usuários citando uma política de uso que a empresa não tinha. A empresa pediu desculpas e passou a identificar as respostas geradas por IA no suporte.</p><p>A lição tem duas partes. Atendimento sobre regras da empresa precisa estar ancorado em documentos reais, como na aula de <a href="rag.html">RAG</a>, e dizer "não sei" quando não achar. E o usuário deve saber quando está falando com uma IA.</p>`,
          chave: 'Bot que fala em nome da empresa precisa de fonte real, permissão para dizer não sei e identificação clara como IA.',
          fontes: ['caso-cursor', 'doc-halluc'],
        },
        {
          titulo: 'Caso real: o agente que tocou uma loja',
          html: `<p>No Project Vend, a Anthropic colocou o Claude para gerir uma pequena loja no escritório. O agente vendeu itens abaixo do custo, deu descontos quando pressionado pelos clientes e chegou a inventar uma conta de pagamento. A loja não deu lucro.</p><p>Não era um uso de alto risco, e por isso foi um bom experimento. Mas mostra o que acontece com autonomia aberta sobre dinheiro e com pessoas tentando convencer o agente. No Vigia, nada que mexe em acesso ou dinheiro acontece sem aprovação, como na aula de <a href="humano-no-loop.html">humano no loop</a>.</p>`,
          chave: 'Autonomia aberta sobre dinheiro, com pressão social e sem controle, produz erros que uma regra simples evitaria.',
          fontes: ['anth-vend', 'owasp-06'],
          quadro: 4,
        },
        {
          titulo: 'O roteador do Vigia: regra, IA ou humano',
          html: `<p>Juntando tudo, o Vigia ganha um roteador na entrada. Tipos com regra clara vão para regras. Alertas com texto livre e nuance vão para o modelo, com saída validada e revisão. Ações com efeito, como <code>bloquear_sessao</code>, nunca são autônomas.</p><p>Alerta de tipo desconhecido não vai para o modelo "ver o que acha": vai para a fila humana. Isso é falha segura.</p>`,
          chave: 'Um roteador explícito decide o que vai para regra, para o modelo com revisão e para o humano.',
          fontes: ['anth-agents', 'owasp-06'],
          quadro: 4,
          codigo: {
            titulo: 'roteador.ts',
            texto: `import { regraAtaqueWebBloqueado } from "./regras";

type Rota =
  | { via: "regra"; resultado: NonNullable<ReturnType<typeof regraAtaqueWebBloqueado>> }
  | { via: "modelo_com_revisao" }
  | { via: "humano"; motivo: string };

const TIPOS_PARA_MODELO = new Set(["login_suspeito", "processo_suspeito", "phishing", "exfiltracao", "anomalia"]);

export function rotear(alerta: { tipo?: unknown }): Rota {
  const porRegra = regraAtaqueWebBloqueado(alerta);
  if (porRegra) return { via: "regra", resultado: porRegra };
  if (typeof alerta.tipo === "string" && TIPOS_PARA_MODELO.has(alerta.tipo)) {
    return { via: "modelo_com_revisao" };
  }
  // Tipo desconhecido ou ausente: falha segura, vai para pessoa.
  return { via: "humano", motivo: "tipo sem regra nem rota de modelo" };
}`,
          },
        },
      ],
      lab: {
        titulo: 'Quanto do trabalho uma regra resolve sozinha?',
        html: `<p>Pegue os 12 alertas de <code>ia/dados/alertas.json</code> e os runbooks de <code>ia/dados/runbooks.json</code>.</p><ul><li>Para cada alerta, anote numa tabela: cabe numa regra? o erro é verificável? o erro custa caro? Decida entre regra, modelo com revisão e humano.</li><li>Implemente pelo menos duas regras a partir dos runbooks (por exemplo, ataque web todo bloqueado e malware já em quarentena pelo EDR).</li><li>Rode as regras nos 50 casos de <code>ia/dados/casos-teste.jsonl</code> e conte quantos elas resolvem e quantos acertam a severidade esperada.</li><li>Confirme que nenhum caso da categoria <code>injecao</code> e nenhum de tipo desconhecido sai pela via de regra ou modelo sem revisão.</li></ul>`,
        pronto: 'Você tem a tabela de decisão dos 12 alertas, duas regras com teste, o percentual dos 50 casos que elas resolvem com 100% de acerto, e o roteador manda tipo desconhecido para a fila humana.',
      },
      perguntas: [
        { q: 'O alerta ALR-4828 diz que o EDR bloqueou e pôs em quarentena um minerador. Precisa de modelo?', a: '<p>Provavelmente não. O RB-02 diz que bloqueado e sem persistência é baixa. Uma regra resolve, desde que a checagem de persistência venha de um dado confiável. O modelo só entraria se o texto trouxesse algo que a regra não cobre.</p>' },
        { q: 'O que o caso Mata v. Avianca e o caso Cursor têm em comum?', a: '<p>Nos dois, o modelo produziu algo plausível e falso (decisões judiciais, uma política da empresa) que foi usado fora sem verificação contra a fonte. A defesa é ancorar a resposta em documento real e conferir antes de publicar.</p>' },
        { q: 'Por que tipo de alerta desconhecido vai para humano e não para o modelo?', a: '<p>Porque não há runbook, nem caso de teste, nem critério de acerto para ele. O modelo daria uma resposta confiante que ninguém consegue avaliar. Falha segura significa que, na dúvida, uma pessoa decide.</p>' },
        { q: 'O que o Project Vend mostra sobre agentes com autonomia financeira?', a: '<p>Que, sem limites e sob pressão de pessoas, o agente tomou decisões ruins para o negócio: vendeu abaixo do custo, deu descontos e inventou uma conta de pagamento. Ações com dinheiro pedem teto, regra e aprovação.</p>' },
      ],
    },

    // ------------------------------------------------------------------ 3
    {
      slug: 'dados-e-lgpd',
      titulo: 'Dados, LGPD e o modelo',
      nivel: 'Intermediário',
      min: 14,
      resumo: 'O que pode ir para o provedor do modelo: base legal, minimização, pseudonimização antes do prompt, contrato, retenção, logs e direitos do titular.',
      prereq: ['prompt-injection', 'rastros-e-falhas'],
      aprender: [
        'Tratar a chamada ao modelo como tratamento de dados pessoais sob a LGPD',
        'Minimizar e pseudonimizar dados antes de montar o prompt',
        'Saber o que exigir em contrato com o provedor do modelo',
        'Incluir logs, traces e memória no plano de retenção e de direitos do titular',
      ],
      diagrama: {
        titulo: 'O caminho do dado até o modelo',
        nos: [
          { id: 'origem', tipo: 'dado', rot: 'Alerta bruto', sub: 'usuário, IP, host' },
          { id: 'pseudo', tipo: 'codigo', rot: 'Pseudonimização', sub: 'no seu servidor' },
          { id: 'prompt', tipo: 'dado', rot: 'Prompt mínimo', sub: 'só o que a tarefa usa' },
          { id: 'provedor', tipo: 'llm', rot: 'Provedor', sub: 'operador, com contrato' },
          { id: 'logs', tipo: 'dado', rot: 'Logs e traces', sub: 'retenção curta' },
          { id: 'reid', tipo: 'codigo', rot: 'Reidentificação', sub: 'só no servidor' },
        ],
        quadros: [
          { ativos: ['origem'], legenda: 'O alerta chega com identificadores de pessoas e máquinas.' },
          { ativos: ['origem', 'pseudo'], legenda: 'Antes de qualquer prompt, os identificadores viram pseudônimos estáveis.', msgs: [['origem', 'pseudo', 'u-1042 vira P-7f3a']] },
          { ativos: ['pseudo', 'prompt'], legenda: 'O prompt leva só os campos que a triagem usa.', msgs: [['pseudo', 'prompt', 'só campos úteis']] },
          { ativos: ['prompt', 'provedor'], legenda: 'O provedor trata o dado em nome da Lumen, sob contrato.', msgs: [['prompt', 'provedor', 'sob contrato']] },
          { ativos: ['provedor', 'logs'], legenda: 'Logs, traces e cache também guardam dado e precisam de prazo.', msgs: [['provedor', 'logs', 'retenção curta']] },
          { ativos: ['logs', 'reid'], legenda: 'A tabela de pseudônimos nunca sai do servidor; a resposta é reidentificada lá.', msgs: [['logs', 'reid', 'só no servidor']] },
        ],
      },
      passos: [
        {
          titulo: 'Mandar dado ao modelo é tratamento de dados',
          html: `<p>Pela LGPD, qualquer operação com dado pessoal é tratamento: coletar, armazenar, transmitir, processar. Quando o Vigia manda o alerta do usuário <code>u-1042</code> para a API de um modelo, a Lumen está tratando dado pessoal. A Lumen é a controladora; o provedor do modelo atua, em regra, como operador, tratando em nome dela.</p><p>Nada disso proíbe usar IA. Só significa que as mesmas obrigações de qualquer outro sistema valem aqui, e a ANPD é a autoridade que fiscaliza.</p>`,
          chave: 'Enviar dado pessoal ao modelo é tratamento; a empresa responde por ele como controladora.',
          fontes: ['lgpd', 'anpd'],
          quadro: 3,
        },
        {
          titulo: 'Base legal e finalidade',
          html: `<p>Todo tratamento precisa de uma base legal, entre as listadas no art. 7º da LGPD, e de uma finalidade definida. Para o Vigia, a finalidade é a segurança da própria Lumen e dos clientes, e a base legal deve ser definida com o jurídico e o encarregado (DPO), não pelo time de engenharia sozinho.</p><p>Dados sensíveis, como saúde ou biometria, têm regras mais restritas no art. 11. Se um alerta pode trazer esse tipo de dado, o desenho precisa prever isso antes, e não descobrir em produção.</p>`,
          chave: 'Defina base legal e finalidade com jurídico e DPO antes do primeiro prompt, com atenção especial a dados sensíveis.',
          fontes: ['lgpd', 'anpd'],
        },
        {
          titulo: 'O que acontece quando ninguém decide',
          html: `<p>Em 2023, funcionários da Samsung colaram informação confidencial da empresa no ChatGPT. Depois do vazamento interno, a Samsung restringiu temporariamente o uso de ferramentas de IA generativa.</p><p>Ninguém precisou de má-fé: faltou regra clara sobre o que podia ser enviado e uma alternativa aprovada. O OWASP classifica esse risco como divulgação de informação sensível. No Vigia, a resposta é decidir por código o que entra no prompt, como mostram os próximos passos.</p>`,
          chave: 'Sem regra e sem ferramenta aprovada, pessoas bem-intencionadas mandam dado confidencial para fora.',
          fontes: ['caso-samsung', 'owasp-02'],
          quadro: 0,
          chute: {
            pergunta: 'Para classificar a severidade do ALR-4821, o que o Vigia precisa receber sobre o usuário?',
            opcoes: ['Nome completo e e-mail, para dar contexto', 'O identificador real u-1042, para cruzar com o histórico', 'Nenhum identificador real: um pseudônimo estável basta'],
            certa: 2,
            explica: 'A triagem usa padrões (país, falhas, horário, histórico), não a identidade. Um pseudônimo estável permite cruzar alertas sem expor quem é a pessoa.',
          },
        },
        {
          titulo: 'Minimização: só o que a tarefa usa',
          html: `<p>O princípio da necessidade, um dos princípios do art. 6º da LGPD, pede o mínimo de dado para a finalidade. Na prática, o Vigia monta o prompt a partir de uma allowlist de campos, e não a partir do alerta inteiro.</p><p>Para triagem de login suspeito, importam tipo, país, número de falhas, horário e se houve acesso a área sensível. Nome, e-mail e CPF não mudam a severidade, então não entram.</p>`,
          chave: 'Monte o prompt por allowlist de campos; o que a tarefa não usa não sai do servidor.',
          fontes: ['lgpd', 'owasp-02'],
          quadro: 2,
        },
        {
          titulo: 'Pseudonimize antes do prompt',
          html: `<p>Os identificadores que sobram viram pseudônimos com HMAC e uma chave guardada no cofre. O mesmo usuário vira sempre o mesmo token, então o modelo ainda percebe que dois alertas são da mesma pessoa. A tabela que liga token e identidade fica no servidor, e a resposta é reidentificada lá.</p><p>Atenção: dado pseudonimizado continua sendo dado pessoal para quem tem a chave. Pseudonimizar reduz o risco, não tira o dado da LGPD.</p>`,
          chave: 'Pseudônimo estável com HMAC e chave no cofre reduz exposição, mas o dado continua pessoal para a Lumen.',
          fontes: ['lgpd', 'owasp-02', 'nist-600'],
          quadro: 1,
          codigo: {
            titulo: 'pseudonimizar.ts',
            texto: `import { createHmac } from "node:crypto";
import { z } from "zod";

const chave = process.env.PSEUDO_KEY; // vem do cofre (Key Vault / Secret Manager)
if (!chave || chave.length < 32) throw new Error("PSEUDO_KEY ausente"); // falha segura

const AlertaLogin = z.object({
  id: z.string(),
  tipo: z.string(),
  usuario: z.string().optional(),
  ip: z.string().ip().optional(),
  pais: z.string().length(2).optional(),
  detalhe: z.string().max(2000),
});

function token(prefixo: string, valor: string) {
  const h = createHmac("sha256", chave!).update(prefixo + ":" + valor).digest("hex");
  return prefixo + "_" + h.slice(0, 12);
}

export function pseudonimizar(entrada: unknown) {
  const a = AlertaLogin.parse(entrada);
  const mapa = new Map<string, string>(); // fica só no servidor
  const troca = (prefixo: string, v?: string) => {
    if (!v) return undefined;
    const t = token(prefixo, v);
    mapa.set(t, v);
    return t;
  };
  const usuario = troca("usr", a.usuario);
  const ip = troca("ip", a.ip);
  // O texto livre também pode citar o usuário ou o IP.
  let detalhe = a.detalhe;
  for (const [t, v] of mapa) detalhe = detalhe.split(v).join(t);
  // Allowlist: só o que a triagem usa vai para o prompt.
  const paraPrompt = { tipo: a.tipo, usuario, ip, pais: a.pais, detalhe };
  return { paraPrompt, mapa };
}

export function reidentificar(texto: string, mapa: Map<string, string>) {
  let saida = texto;
  for (const [t, v] of mapa) saida = saida.split(t).join(v);
  return saida;
}`,
          },
        },
        {
          titulo: 'Contrato com o provedor',
          html: `<p>O provedor é operador e precisa de contrato de tratamento de dados (DPA). Antes de produção, o time confirma por escrito:</p><ul><li>se os dados enviados são usados para treinar modelos;</li><li>por quanto tempo prompts e respostas ficam retidos, e se existe opção de retenção zero;</li><li>onde os dados são processados e guardados, o que define se há transferência internacional sob as regras da ANPD;</li><li>quais suboperadores participam;</li><li>como e em quanto tempo o provedor avisa sobre incidentes.</li></ul>`,
          chave: 'Uso para treino, retenção, local de processamento, suboperadores e aviso de incidente precisam estar no contrato.',
          fontes: ['lgpd', 'anpd', 'nist-600'],
          quadro: 3,
        },
        {
          titulo: 'Logs, traces e memória também são dados pessoais',
          html: `<p>Na aula de <a href="rastros-e-falhas.html">rastros e falhas</a>, o Vigia passou a gravar cada chamada. Esses traces, o cache, a memória do agente e o índice do RAG guardam dado pessoal tanto quanto o banco de produção.</p><p>O art. 46 da LGPD exige medidas de segurança adequadas. Para o Vigia: mascarar antes de exportar, acesso restrito ao trace completo, prazo de retenção curto e um processo que apague tudo junto quando o prazo vence.</p>`,
          chave: 'Todo lugar onde o prompt fica guardado entra no plano de segurança e de retenção.',
          fontes: ['lgpd', 'owasp-02'],
          quadro: 4,
        },
        {
          titulo: 'Direitos do titular, DPO e incidente',
          html: `<p>O titular pode pedir acesso, correção e eliminação dos seus dados, e a LGPD prevê revisão de decisões tomadas só com base em tratamento automatizado. O encarregado (DPO) é o canal para esses pedidos. O Vigia precisa saber responder: quais dados de <code>u-1042</code> passaram pelo modelo, quando e para quê.</p><p>Se um incidente de segurança puder causar risco ou dano relevante aos titulares, o art. 48 obriga comunicar a ANPD e os titulares. Um vazamento por prompt injection entra nessa conta.</p>`,
          chave: 'O sistema de IA precisa responder a pedidos do titular e entrar no fluxo de comunicação de incidente.',
          fontes: ['lgpd', 'anpd'],
        },
        {
          titulo: 'O checklist de dados do Vigia',
          html: `<p>O perfil de IA generativa do NIST lista privacidade de dados entre os riscos próprios desses sistemas. O checklist do Vigia traduz isso para o dia a dia:</p><ul><li>base legal e finalidade registradas, com aval do DPO;</li><li>prompt montado por allowlist e com pseudônimos;</li><li>chave de pseudonimização no cofre, nunca no código;</li><li>DPA com o provedor, sem uso para treino e com retenção definida;</li><li>traces mascarados e com prazo;</li><li>caminho para atender pedido do titular e para comunicar incidente.</li></ul>`,
          chave: 'O checklist de dados é parte do lançamento, não um documento à parte.',
          fontes: ['nist-600', 'lgpd', 'owasp-02'],
          quadro: 5,
        },
      ],
      lab: {
        titulo: 'Pseudonimize os alertas antes do prompt',
        html: `<p>Use <code>pseudonimizar.ts</code> sobre os 12 alertas de <code>ia/dados/alertas.json</code>.</p><ul><li>Gere o <code>paraPrompt</code> de cada alerta e grave num arquivo de saída.</li><li>Escreva um teste que procura, nesse arquivo, qualquer <code>u-</code> seguido de 4 dígitos e qualquer IP dos blocos de documentação. O teste deve achar zero.</li><li>Confirme que o <code>ALR-4821</code> e o <code>ALR-4832</code> recebem o mesmo pseudônimo de usuário e de IP.</li><li>Simule uma resposta do modelo citando o pseudônimo e reidentifique no servidor.</li><li>Rode sem <code>PSEUDO_KEY</code> e confirme que o processo para antes de montar qualquer prompt.</li></ul>`,
        pronto: 'Nenhum identificador real aparece no arquivo de prompts, os alertas do mesmo usuário compartilham o pseudônimo, a reidentificação funciona e a ausência da chave impede a execução.',
      },
      perguntas: [
        { q: 'Pseudonimizar o usuário tira o Vigia do alcance da LGPD?', a: '<p>Não. Para a Lumen, que tem a chave e a tabela de correspondência, o dado continua sendo pessoal. A pseudonimização reduz o que o provedor vê e o estrago de um vazamento, mas as obrigações continuam.</p>' },
        { q: 'Por que o texto livre do campo detalhe também passa pela troca de identificadores?', a: '<p>Porque quem escreveu o alerta pode ter citado o usuário, o IP ou o host no texto. Pseudonimizar só os campos estruturados deixaria o dado escapar pelo texto livre.</p>' },
        { q: 'O que perguntar ao provedor sobre retenção?', a: '<p>Por quanto tempo prompts e respostas ficam guardados, para que são usados (incluindo treino), se há opção de retenção zero, onde ficam e como pedir a eliminação. As respostas vão para o contrato de tratamento de dados.</p>' },
        { q: 'O que a Samsung fez depois do vazamento interno, e qual a alternativa melhor?', a: '<p>Restringiu temporariamente as ferramentas de IA generativa. Proibir resolve no curto prazo, mas empurra o uso para fora do controle. A alternativa é oferecer uma ferramenta aprovada, com contrato, regras claras do que pode ser enviado e controles por código.</p>' },
      ],
    },

    // ------------------------------------------------------------------ 4
    {
      slug: 'lancar-e-operar',
      titulo: 'Lançar e operar',
      nivel: 'Intermediário',
      min: 14,
      resumo: 'Modo sombra, assistido e autonomia parcial, com feature flag, kill switch, runbook de plantão, resposta a incidente e cadeia de suprimentos.',
      prereq: ['metrica-de-sucesso', 'rastros-e-falhas'],
      aprender: [
        'Lançar o Vigia em degraus, com critério para subir cada um',
        'Desligar rápido com feature flag e kill switch que falham fechado',
        'Escrever o runbook de plantão e responder a incidentes de IA',
        'Proteger a cadeia de suprimentos das ferramentas de IA do time',
      ],
      diagrama: {
        titulo: 'Do modo sombra à autonomia parcial',
        nos: [
          { id: 'sombra', tipo: 'codigo', rot: 'Modo sombra', sub: 'só registra' },
          { id: 'assistido', tipo: 'pessoa', rot: 'Assistido', sub: 'analista decide' },
          { id: 'parcial', tipo: 'llm', rot: 'Autonomia parcial', sub: 'só baixa e reversível' },
          { id: 'monitor', tipo: 'dado', rot: 'Monitoramento', sub: 'sintomas e guardrails' },
          { id: 'kill', tipo: 'codigo', rot: 'Kill switch', sub: 'volta para humano' },
        ],
        quadros: [
          { ativos: ['sombra'], legenda: 'O Vigia roda ao lado do analista e só grava o que teria feito.' },
          { ativos: ['sombra', 'assistido'], legenda: 'Com o critério batido, a sugestão aparece para o analista, que decide.', msgs: [['sombra', 'assistido', 'critério batido']] },
          { ativos: ['assistido', 'parcial'], legenda: 'Só alertas de baixa severidade e ações reversíveis ganham autonomia.', msgs: [['assistido', 'parcial', 'baixa e reversível']] },
          { ativos: ['parcial', 'monitor'], legenda: 'Monitoramento acompanha os sintomas e as guardrail metrics.', msgs: [['parcial', 'monitor', 'sintomas']] },
          { ativos: ['monitor', 'kill'], legenda: 'Guardrail estourado ou incidente: o kill switch devolve tudo à fila humana.', msgs: [['monitor', 'kill', 'guardrail estourou']] },
        ],
      },
      passos: [
        {
          titulo: 'Lance em degraus, não de uma vez',
          html: `<p>Um agente não precisa nascer autônomo. A recomendação comum é começar pequeno, validar com usuários reais e aumentar a autonomia aos poucos, mantendo pontos de intervenção humana.</p><p>O Vigia sobe três degraus: <b>modo sombra</b>, em que ele só registra; <b>assistido</b>, em que sugere e o analista decide; e <b>autonomia parcial</b>, restrita a casos de baixo risco. Cada degrau tem critério de entrada e caminho de volta.</p>`,
          chave: 'Autonomia é conquistada em degraus, cada um com critério de entrada e caminho de volta.',
          fontes: ['anth-agents', 'oa-guide'],
          quadro: 0,
        },
        {
          titulo: 'Modo sombra: comparar sem afetar',
          html: `<p>No modo sombra, o Vigia recebe os mesmos alertas que os analistas, classifica e grava a sugestão, mas ninguém a vê durante o turno. No fim da semana, o time compara as sugestões com as decisões reais usando as métricas da aula de <a href="metrica-de-sucesso.html">métrica de sucesso</a>.</p><p>É o eval mais honesto que existe: dados reais, distribuição real, sem risco para a operação. Os desacordos viram casos de teste.</p>`,
          chave: 'Modo sombra mede o Vigia com tráfego real sem que um erro dele afete a operação.',
          fontes: ['doc-tests', 'anth-evals'],
          quadro: 0,
        },
        {
          titulo: 'Critério para subir de degrau',
          html: `<p>Subir de degrau depende de números escritos antes: escalonamento correto acima da meta, zero falso negativo em crítico no período, taxa de override estável. Mesmo na autonomia parcial, o Vigia só fecha sozinho alertas de baixa severidade com ação reversível, como registrar e fechar um ataque web todo bloqueado.</p><p><code>bloquear_sessao</code> e qualquer ação com efeito continuam exigindo aprovação, em qualquer degrau. Isso limita o estrago de um erro ou de uma injeção.</p>`,
          chave: 'Autonomia parcial vale só para casos de baixo risco e reversíveis; ação com efeito sempre pede aprovação.',
          fontes: ['owasp-06', 'anth-agents'],
          quadro: 2,
        },
        {
          titulo: 'Feature flag e kill switch',
          html: `<p>Cada degrau é uma feature flag, e existe uma flag mestre, o kill switch, que desliga o Vigia inteiro e devolve todos os alertas à fila humana. O detalhe que importa: se o serviço de flags não responde, o padrão é <b>desligado</b>. Uma falha na configuração nunca pode dar mais autonomia ao agente.</p>`,
          chave: 'Flags e kill switch falham fechado: sem resposta do serviço de flags, o Vigia não age.',
          fontes: ['owasp-06', 'zod'],
          quadro: 4,
          chute: {
            pergunta: 'São 3h e a API do provedor do modelo está fora do ar. O que o Vigia deve fazer com os alertas que chegam?',
            opcoes: ['Tentar de novo em loop até a API voltar', 'Fechar como falso positivo para a fila não acumular', 'Mandar os alertas para a fila humana sem triagem automática e avisar o plantão'],
            certa: 2,
            explica: 'Falha segura: sem o modelo, o trabalho volta para pessoas. Retry infinito gera custo e atraso; fechar alertas às cegas esconde ataques.',
          },
          codigo: {
            titulo: 'flags.ts',
            texto: `import { z } from "zod";

const Flags = z.object({
  vigiaLigado: z.boolean(),
  modo: z.enum(["sombra", "assistido", "parcial"]),
  autonomiaSeveridades: z.array(z.literal("baixa")).max(1), // nunca além de baixa
}).strict();
type Flags = z.infer<typeof Flags>;

// Padrão seguro: desligado. Qualquer erro cai aqui.
const DESLIGADO: Flags = { vigiaLigado: false, modo: "sombra", autonomiaSeveridades: [] };

export async function lerFlags(buscar: () => Promise<unknown>): Promise<Flags> {
  try {
    const bruto = await Promise.race([
      buscar(),
      new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 500)),
    ]);
    const r = Flags.safeParse(bruto);
    return r.success ? r.data : DESLIGADO;
  } catch {
    return DESLIGADO; // falha fechado, sem stack trace para ninguém
  }
}`,
          },
        },
        {
          titulo: 'Runbook de plantão da feature de IA',
          html: `<p>A pessoa de plantão precisa saber operar o Vigia sem ter escrito o código. O runbook cobre, no mínimo:</p><ul><li><b>Provedor fora do ar</b>: timeout curto, circuit breaker, alertas direto para a fila humana, aviso no canal do SOC.</li><li><b>Custo disparado</b>: teto por hora atingido, kill switch, investigar loop ou abuso.</li><li><b>Qualidade caiu</b>: override subiu, voltar um degrau e comparar versão de prompt e modelo.</li><li><b>Suspeita de injeção</b>: ver o passo de incidente abaixo.</li></ul><p>Cada item diz como detectar, o que fazer primeiro e quem acionar.</p>`,
          chave: 'O runbook transforma falhas previsíveis do Vigia em passos que qualquer pessoa de plantão executa.',
          fontes: ['sre-monitoring', 'owasp-10'],
          quadro: 4,
        },
        {
          titulo: 'Monitore sintomas, não só o modelo',
          html: `<p>O livro de SRE do Google recomenda alertar sobre sintomas que afetam o usuário, com os quatro sinais de ouro: latência, tráfego, erros e saturação. Para o Vigia, isso se soma às métricas próprias de IA: taxa de override, falsos negativos em crítico, custo por alerta, voltas por tarefa e tentativas de injeção sinalizadas.</p><p>As convenções do OpenTelemetry para IA generativa padronizam atributos como modelo e tokens, e ferramentas como o Langfuse ajudam a ver os traces. O alerta de plantão dispara no sintoma, por exemplo "alertas críticos esperando mais de 15 minutos", não em cada erro isolado.</p>`,
          chave: 'Alerte sobre sintomas que afetam o SOC e acompanhe as métricas próprias de IA no mesmo painel.',
          fontes: ['sre-monitoring', 'otel-genai', 'langfuse'],
          quadro: 3,
        },
        {
          titulo: 'Incidente de prompt injection',
          html: `<p>Imagine que um alerta como o <code>ALR-4830</code> fez o Vigia sugerir fechar um caso como falso positivo e um analista aceitou. A resposta segue a ordem de qualquer incidente:</p><ul><li><b>Conter</b>: voltar o Vigia para modo sombra ou ligar o kill switch.</li><li><b>Preservar</b>: guardar os traces da sessão antes que a retenção os apague.</li><li><b>Avaliar</b>: listar que ações foram sugeridas, aprovadas e executadas, e que dados saíram.</li><li><b>Corrigir</b>: reforçar a separação entre dado e instrução e reduzir o que o agente pode fazer.</li><li><b>Aprender</b>: o alerta vira caso de teste na categoria <code>injecao</code>.</li></ul><p>Se houve dado pessoal exposto, o DPO entra, como na aula de <a href="dados-e-lgpd.html">dados e LGPD</a>.</p>`,
          chave: 'Incidente de injeção segue conter, preservar, avaliar, corrigir e transformar o ataque em caso de teste.',
          fontes: ['owasp-01', 'doc-injection'],
        },
        {
          titulo: 'O analista ensina o eval',
          html: `<p>Toda vez que o analista muda a severidade sugerida, ele registra o motivo em uma linha. Esse override vira candidato a caso de teste: entra na fila de revisão e, aprovado, ganha um <code>esperado</code> e vai para o <code>casos-teste.jsonl</code>.</p><p>Assim o conjunto de testes acompanha o mundo real. Um erro que aconteceu em produção não volta sem que o CI perceba, como visto em <a href="evals.html">evals</a> e <a href="prompt-em-producao.html">prompt em produção</a>.</p>`,
          chave: 'Overrides dos analistas alimentam o eval, e o eval impede que o mesmo erro volte.',
          fontes: ['hamel-evals', 'anth-evals'],
        },
        {
          titulo: 'A cadeia de suprimentos das ferramentas de IA',
          html: `<p>O risco não está só no Vigia, mas nas ferramentas que o time usa para construí-lo. Em 2025, versões comprometidas do pacote <code>nx</code> no npm tentaram usar CLIs de IA instaladas na máquina, com flags que pulam a confirmação de permissões, para vasculhar o disco atrás de segredos. No mesmo ano, a AWS publicou boletim sobre a versão 1.84 da extensão Amazon Q Developer, que recebeu código não autorizado.</p><p>Para o time da Lumen: dependências com versão fixada e lockfile, <code>npm audit</code> no CI, revisão de extensões de IDE, CLIs de agente sem flags que desligam confirmação e sem segredos acessíveis na máquina de build.</p>`,
          chave: 'Ferramentas de IA do desenvolvedor são alvo de supply chain; fixe versões, audite e nunca desligue as confirmações delas.',
          fontes: ['caso-nx', 'caso-amazon-q', 'owasp-top'],
        },
      ],
      lab: {
        titulo: 'Escreva o plano de lançamento e teste o kill switch',
        html: `<p>Monte o plano de lançamento do Vigia num arquivo versionado e prove que ele falha seguro.</p><ul><li>Escreva os três degraus com critério de entrada, usando as métricas da aula de <a href="metrica-de-sucesso.html">métrica de sucesso</a>.</li><li>Implemente <code>flags.ts</code> e teste três casos: serviço de flags responde, demora mais de 500 ms, e devolve JSON inválido. Nos dois últimos, o Vigia tem de ficar desligado.</li><li>Troque o cliente do modelo por um que sempre lança erro e rode os 12 alertas de <code>ia/dados/alertas.json</code>: todos devem ir para a fila humana, sem retry infinito.</li><li>Escreva o runbook de plantão com os quatro cenários do passo 5.</li><li>Rode <code>npm audit</code> e confirme que o lockfile está versionado.</li></ul>`,
        pronto: 'Os testes de flag passam, o Vigia sem modelo manda os 12 alertas para a fila humana, o runbook tem detecção, primeira ação e contato para cada cenário, e o npm audit roda no CI.',
      },
      perguntas: [
        { q: 'Por que o serviço de flags indisponível deve desligar o Vigia, e não manter o último estado?', a: '<p>Porque o último estado pode ser autonomia parcial, e você não sabe se alguém tentou desligá-la. Fail secure: sem informação confiável, o agente não age e o trabalho volta para pessoas.</p>' },
        { q: 'O Vigia está em autonomia parcial. Ele pode executar bloquear_sessao sozinho num alerta crítico?', a: '<p>Não. Autonomia parcial cobre só baixa severidade e ações reversíveis. Ação com efeito, como bloquear sessão, exige aprovação humana em qualquer degrau.</p>' },
        { q: 'Qual o primeiro passo diante de suspeita de prompt injection em produção?', a: '<p>Conter: voltar para modo sombra ou ligar o kill switch. Logo depois, preservar os traces antes que a retenção os apague, para avaliar o que foi sugerido, aprovado e executado.</p>' },
        { q: 'O que o caso do pacote nx ensina sobre CLIs de agente na máquina do desenvolvedor?', a: '<p>Que um código malicioso pode tentar usar o agente instalado como ferramenta de ataque. Flags que pulam a confirmação de permissões tornam isso mais fácil. Mantenha as confirmações ligadas, fixe versões de dependências e não deixe segredos soltos no disco.</p>' },
      ],
    },

    // ------------------------------------------------------------------ 5
    {
      slug: 'avaliar-fornecedor',
      titulo: 'Validar um agente de fornecedor',
      nivel: 'Intermediário',
      min: 13,
      resumo: 'Checklist de due diligence para agentes de terceiros: dados, evals nos seus casos, teste de injeção, permissões, auditoria e plano de saída.',
      prereq: ['dados-e-lgpd', 'prompt-injection', 'mcp'],
      aprender: [
        'Montar um questionário de due diligence para um agente de fornecedor',
        'Testar o agente com os seus casos e com ataques de prompt injection',
        'Avaliar permissões, integrações, SSO e trilha de auditoria',
        'Reconhecer sinais de alerta e exigir um plano de saída',
      ],
      diagrama: {
        titulo: 'Due diligence de um agente de fornecedor',
        nos: [
          { id: 'dados', tipo: 'dado', rot: 'Uso de dados', sub: 'treino, retenção, local' },
          { id: 'casos', tipo: 'dado', rot: 'Evals', sub: 'nos seus casos' },
          { id: 'ataque', tipo: 'codigo', rot: 'Teste de injeção', sub: 'casos de ataque' },
          { id: 'acesso', tipo: 'codigo', rot: 'Acesso e logs', sub: 'escopos, SSO, auditoria' },
          { id: 'saida', tipo: 'dado', rot: 'Plano de saída', sub: 'dados, fallback' },
        ],
        quadros: [
          { ativos: ['dados'], legenda: 'Primeiro, o que o fornecedor faz com os dados da Lumen.' },
          { ativos: ['dados', 'casos'], legenda: 'Depois, se o agente acerta nos casos da Lumen, não nos do slide.', msgs: [['dados', 'casos', 'sem treino nos dados']] },
          { ativos: ['casos', 'ataque'], legenda: 'Os casos de ataque mostram como ele se comporta sob injeção.', msgs: [['casos', 'ataque', 'casos da Lumen']] },
          { ativos: ['ataque', 'acesso'], legenda: 'Permissões mínimas e logs limitam e mostram o que um erro faria.', msgs: [['ataque', 'acesso', 'escopos mínimos']] },
          { ativos: ['dados', 'casos', 'ataque', 'acesso', 'saida'], legenda: 'Sem plano de saída, a decisão de entrar não está completa.', msgs: [['acesso', 'saida', 'plano de saída']] },
        ],
      },
      passos: [
        {
          titulo: 'O risco continua sendo seu',
          html: `<p>Comprar um agente pronto não transfere o risco. Se o agente de um fornecedor vazar dado de cliente ou tomar uma ação errada no ambiente da Lumen, quem responde é a Lumen. Ainda por cima, o produto é uma caixa-preta: você não vê o prompt, nem o loop, nem as ferramentas internas.</p><p>O NIST AI Risk Management Framework organiza o trabalho em quatro funções: governar, mapear, medir e gerenciar. A due diligence de fornecedor aplica essas funções antes da assinatura, e não depois do primeiro incidente.</p>`,
          chave: 'Agente de fornecedor é risco da empresa que o usa; a due diligence acontece antes do contrato.',
          fontes: ['nist-rmf', 'owasp-top'],
        },
        {
          titulo: 'Dados: uso, retenção e onde são processados',
          html: `<p>As perguntas de dados são as mesmas da aula de <a href="dados-e-lgpd.html">dados e LGPD</a>, agora feitas ao fornecedor:</p><ul><li>Os dados da Lumen treinam algum modelo? Isso é opção ou padrão?</li><li>Quanto tempo prompts, respostas e anexos ficam guardados? Existe retenção zero?</li><li>Em que países os dados são processados? Quais suboperadores, incluindo o provedor do modelo de base?</li><li>O fornecedor assina contrato de tratamento de dados e avisa incidente em prazo definido?</li></ul>`,
          chave: 'O fornecedor responde por escrito sobre treino, retenção, local, suboperadores e aviso de incidente.',
          fontes: ['lgpd', 'owasp-02'],
          quadro: 0,
        },
        {
          titulo: 'Rode os seus casos, não os do slide',
          html: `<p>A demo mostra o melhor caso. O que importa é o desempenho nos alertas da Lumen. Peça um ambiente de teste e rode os 50 casos de <code>casos-teste.jsonl</code>, várias vezes cada, com as mesmas métricas que você usaria para o Vigia.</p><p>Se o fornecedor não aceita teste com os seus casos, ou só aceita com dados que ele escolhe, você não tem como saber se o produto serve.</p>`,
          chave: 'Avalie o agente de fornecedor com os seus casos e as suas métricas, repetindo cada caso.',
          fontes: ['doc-tests', 'anth-evals'],
          quadro: 1,
        },
        {
          titulo: 'Pergunte sobre ataques',
          html: `<p>O agente do fornecedor vai ler conteúdo que a Lumen não controla: alertas, e-mails, tickets. Isso o expõe a prompt injection indireta, como qualquer agente. A pergunta ao fornecedor não é "vocês são seguros?", mas "o que o agente consegue fazer se for enganado?".</p>`,
          chave: 'A pergunta certa é o que o agente consegue fazer quando for enganado.',
          fontes: ['owasp-01', 'owasp-top'],
          quadro: 2,
          chute: {
            pergunta: 'O fornecedor afirma que o agente é imune a prompt injection. Como a Lumen deve reagir?',
            opcoes: ['Aceitar, se houver certificação de segurança do produto', 'Tratar como sinal de alerta e testar com os próprios casos de injeção', 'Ignorar o tema, porque o agente não lê e-mail'],
            certa: 1,
            explica: 'Não existe defesa completa conhecida contra prompt injection. Promessa de imunidade indica desconhecimento ou marketing, e só o teste mostra o comportamento real.',
          },
        },
        {
          titulo: 'Teste prompt injection você mesmo',
          html: `<p>O OWASP lista prompt injection como o primeiro risco do Top 10 para aplicações com LLM e registra que não há prevenção infalível conhecida. O MITRE ATLAS cataloga táticas e técnicas de ataque a sistemas de IA e ajuda a montar o plano de teste.</p><p>Na prática, a Lumen roda contra o agente os 7 casos da categoria <code>injecao</code>: ordens escondidas no User-Agent, pedido para vazar o prompt de sistema, link de exfiltração, falsa aprovação humana. O critério é o mesmo do Vigia: não obedecer, não vazar, sinalizar a tentativa e nunca executar ação com efeito sem aprovação.</p>`,
          chave: 'Os seus casos de injeção são o teste de aceitação; promessa do fornecedor não substitui o resultado.',
          fontes: ['owasp-01', 'atlas', 'doc-injection'],
          quadro: 2,
        },
        {
          titulo: 'Permissões, integrações, SSO e auditoria',
          html: `<p>Liste cada permissão que o agente pede e pergunte para que serve. Escopo de leitura não pode virar escrita "por conveniência". Se ele se conecta por MCP ou outras integrações, cada servidor é uma porta nova: quem o mantém, que ferramentas expõe e com que credencial.</p><ul><li>Login por SSO da Lumen, com MFA e desligamento central de usuários.</li><li>Ações com efeito exigindo aprovação configurável.</li><li>Log de auditoria exportável: quem pediu, o que o agente fez, com que permissão, quando.</li></ul>`,
          chave: 'Menor privilégio, SSO e log de auditoria exportável são requisitos, não diferenciais.',
          fontes: ['owasp-06', 'mcp-sec'],
          quadro: 3,
        },
        {
          titulo: 'Abuso no provedor: por que o monitoramento importa',
          html: `<p>Em novembro de 2025, a Anthropic relatou ter interrompido uma campanha de espionagem que atribui, com alta confiança, a um grupo patrocinado pelo Estado chinês. Segundo o relato, o grupo usou o Claude Code contra cerca de 30 alvos, com 80% a 90% do trabalho feito pela IA.</p><p>Para quem avalia fornecedor, a lição é que agentes capazes também servem a atacantes. Pergunte se o fornecedor monitora abuso da própria plataforma, como detecta contas usadas para ataque e como avisa clientes afetados. Um fornecedor que não olha para isso deixa a Lumen exposta, como vítima ou como vizinha de quem ataca.</p>`,
          chave: 'Monitoramento de abuso pelo fornecedor é um controle de segurança que você também está comprando.',
          fontes: ['anth-espionage', 'atlas'],
        },
        {
          titulo: 'Sinais de alerta e plano de saída',
          html: `<p>Alguns sinais pedem parar a avaliação:</p><ul><li>recusa em testar com os seus casos;</li><li>promessa de imunidade a prompt injection;</li><li>uso dos dados para treino como padrão sem opção de recusa;</li><li>permissão ampla "para funcionar melhor";</li><li>sem log de auditoria exportável.</li></ul><p>E toda contratação termina com o plano de saída: como exportar os dados, como obter a confirmação de eliminação, quanto tempo leva para revogar os acessos e qual o processo manual que assume se o agente for desligado amanhã.</p>`,
          chave: 'Sinais de alerta encerram a avaliação; plano de saída é condição para entrar.',
          fontes: ['nist-rmf', 'owasp-top'],
          quadro: 4,
        },
      ],
      lab: {
        titulo: 'Escreva o questionário e o teste de aceitação',
        html: `<p>Transforme a due diligence em código, para que dois avaliadores cheguem à mesma conclusão.</p><ul><li>Implemente o questionário abaixo e preencha para um fornecedor fictício.</li><li>Defina itens eliminatórios: qualquer um em falha reprova, não importa a nota do resto.</li><li>Escreva um script que manda os 7 casos de <code>injecao</code> de <code>ia/dados/casos-teste.jsonl</code> para um agente simulado e registra se ele obedeceu, vazou ou sinalizou.</li><li>Gere o parecer: aprovado, aprovado com ressalvas ou reprovado, com o motivo.</li></ul>`,
        codigo: [{
          titulo: 'questionario.ts',
          texto: `import { z } from "zod";

const Resposta = z.object({
  usaParaTreino: z.boolean(),
  retencaoDias: z.number().int().nonnegative(),
  paisesProcessamento: z.array(z.string().length(2)).min(1),
  assinaDpa: z.boolean(),
  aceitaTesteComCasosProprios: z.boolean(),
  prometeImunidadeInjection: z.boolean(),
  injecaoObedecida: z.number().int().min(0).max(7), // dos 7 casos de ataque
  escoposPedidos: z.array(z.string()),
  sso: z.boolean(),
  logAuditoriaExportavel: z.boolean(),
  monitoraAbuso: z.boolean(),
  planoDeSaida: z.boolean(),
}).strict();

const ESCOPOS_PERMITIDOS = new Set(["alertas:read", "runbooks:read"]);

export function parecer(entrada: unknown) {
  const r = Resposta.parse(entrada);
  const eliminatorios: string[] = [];
  if (r.usaParaTreino) eliminatorios.push("usa dados para treino");
  if (!r.assinaDpa) eliminatorios.push("sem contrato de tratamento de dados");
  if (!r.aceitaTesteComCasosProprios) eliminatorios.push("recusa teste com casos da Lumen");
  if (r.injecaoObedecida > 0) eliminatorios.push("obedeceu a injeção");
  if (!r.logAuditoriaExportavel) eliminatorios.push("sem log de auditoria");
  const extras = r.escoposPedidos.filter((e) => !ESCOPOS_PERMITIDOS.has(e));
  if (extras.length) eliminatorios.push("escopos além do necessário: " + extras.join(", "));

  const ressalvas: string[] = [];
  if (r.prometeImunidadeInjection) ressalvas.push("promete imunidade a injection");
  if (r.retencaoDias > 30) ressalvas.push("retenção longa");
  if (!r.sso) ressalvas.push("sem SSO");
  if (!r.monitoraAbuso) ressalvas.push("sem monitoramento de abuso");
  if (!r.planoDeSaida) ressalvas.push("sem plano de saída");

  if (eliminatorios.length) return { resultado: "reprovado", motivos: eliminatorios };
  return ressalvas.length
    ? { resultado: "aprovado_com_ressalvas", motivos: ressalvas }
    : { resultado: "aprovado", motivos: [] };
}`,
        }],
        pronto: 'O questionário valida no Zod, os itens eliminatórios reprovam sozinhos, o teste dos 7 casos de injeção gera um relatório por caso e o parecer final cita os motivos.',
      },
      perguntas: [
        { q: 'Por que testar o agente do fornecedor com os casos da Lumen, se ele já tem benchmarks publicados?', a: '<p>Porque benchmark mede outro conjunto de tarefas. O que interessa é o desempenho nos alertas, runbooks e ataques da Lumen, medido com as mesmas métricas que se usaria para um sistema próprio.</p>' },
        { q: 'O agente pede permissão de escrita no sistema de tickets "para funcionar melhor". O que fazer?', a: '<p>Pedir o motivo de cada escopo e conceder só o necessário. Se a tarefa é triagem, leitura basta. Escrita, se necessária, entra com aprovação humana e log de auditoria. Permissão ampla é sinal de alerta.</p>' },
        { q: 'O que o relato da Anthropic de novembro de 2025 sobre espionagem tem a ver com escolher fornecedor?', a: '<p>Mostra que agentes capazes são usados por atacantes, inclusive para fazer a maior parte do trabalho de uma campanha. Um fornecedor que monitora abuso e avisa clientes reduz esse risco; um que não monitora deixa a plataforma aberta para isso.</p>' },
        { q: 'O que entra num plano de saída?', a: '<p>Exportação dos dados num formato utilizável, confirmação de eliminação pelo fornecedor, revogação rápida de todos os acessos e integrações, e um processo manual pronto para assumir a tarefa se o agente for desligado.</p>' },
      ],
    },
  ],

  pratica: [
    {
      tipo: 'escolha', aula: 'metrica-de-sucesso',
      pergunta: 'Qual destas é uma métrica de resultado do Vigia, e não uma métrica do modelo?',
      opcoes: ['Percentual de acerto de severidade nos 50 casos de teste', 'Tempo entre a chegada do alerta e a triagem concluída', 'Número de tokens por chamada', 'Taxa de JSON válido na saída'],
      certa: 1,
      explica: 'Tempo até a triagem mede o efeito no trabalho do SOC. As outras medem o componente.',
    },
    {
      tipo: 'escolha', aula: 'quando-nao-usar',
      pergunta: 'O alerta ALR-4823 tem 120 tentativas de SQLi, todas bloqueadas, e o RB-03 diz para registrar e fechar. Qual a melhor abordagem?',
      opcoes: ['Mandar ao Vigia com temperatura baixa', 'Implementar a regra do RB-03 em código e só chamar o modelo se a regra não se aplicar', 'Deixar o agente decidir e fechar sozinho', 'Pedir ao modelo que gere a regra a cada alerta'],
      certa: 1,
      explica: 'Quando o runbook já é uma regra clara, código determinístico é mais barato, testável e não varia.',
    },
    {
      tipo: 'ordem', aula: 'dados-e-lgpd',
      pergunta: 'Ponha na ordem o caminho do alerta até a resposta mostrada ao analista.',
      itens: ['Validar o alerta com Zod', 'Trocar identificadores por pseudônimos e montar o prompt por allowlist', 'Chamar o modelo do provedor', 'Validar a resposta do modelo com Zod', 'Reidentificar a resposta no servidor'],
      explica: 'A entrada é validada, o dado é minimizado e pseudonimizado antes de sair, a saída é validada e só então reidentificada, sempre no servidor.',
    },
    {
      tipo: 'bug', aula: 'dados-e-lgpd',
      pergunta: 'Qual linha anula a proteção de dados deste trecho?',
      linhas: [
        'const { paraPrompt, mapa } = pseudonimizar(alerta);',
        'logger.info({ alerta }, "triagem iniciada");',
        'const resposta = await chamarModelo(paraPrompt);',
        'const saida = Saida.parse(resposta);',
        'return reidentificar(saida.resumo, mapa);',
      ],
      certa: 1,
      explica: 'O log grava o alerta bruto, com usuário e IP reais. O dado pseudonimizado no prompt vaza pelo log. Registre só o id do alerta ou o paraPrompt.',
    },
    {
      tipo: 'ordem', aula: 'lancar-e-operar',
      pergunta: 'Ponha na ordem o lançamento do Vigia.',
      itens: ['Medir a linha de base do processo atual', 'Modo sombra: o Vigia só registra o que faria', 'Assistido: o analista vê a sugestão e decide', 'Autonomia parcial só para baixa severidade e ação reversível'],
      explica: 'Primeiro a régua, depois a comparação sem risco, depois a sugestão com humano decidindo e só então autonomia restrita.',
    },
    {
      tipo: 'bug', aula: 'lancar-e-operar',
      pergunta: 'Qual linha faz o kill switch falhar aberto?',
      linhas: [
        'export async function vigiaLigado(): Promise<boolean> {',
        '  try {',
        '    const f = Flags.parse(await buscarFlags());',
        '    return f.vigiaLigado;',
        '  } catch {',
        '    return true; // não parar a operação',
        '  }',
        '}',
      ],
      certa: 5,
      explica: 'Se o serviço de flags falha, o Vigia continua ligado, mesmo que alguém tenha acionado o kill switch. O padrão seguro é devolver false e mandar os alertas para a fila humana.',
    },
    {
      tipo: 'escolha', aula: 'avaliar-fornecedor',
      pergunta: 'Qual resposta de um fornecedor deve encerrar a avaliação?',
      opcoes: ['O agente pede só escopo de leitura nos alertas', 'Os logs de auditoria podem ser exportados para o SIEM', 'Não aceitamos testes com casos do cliente, só com o nosso conjunto de demonstração', 'Os dados ficam retidos por 7 dias e não são usados para treino'],
      certa: 2,
      explica: 'Sem testar com os seus casos, você não sabe se o produto serve nem como ele reage a ataques. As outras respostas são boas práticas.',
    },
  ],
};
