# IA Expert Guide: como as aulas são escritas

Todas as páginas de `ia/` são geradas por `node tools/build-ia.mjs` a partir dos arquivos desta pasta. **Não edite `ia/*.html` à mão:** edite aqui e rode o gerador. Depois rode `node tools/build-busca.mjs` e os testes.

- `fontes.mjs`: a bibliografia. Toda fonte citada numa aula vem daqui, pelo id, e cada URL foi conferida.
- `aulas/0N-*.mjs`: uma trilha por arquivo, com as aulas e os exercícios de prática.
- `casos.mjs`: os casos reais de "Como fazem na prática".
- `paginas/*.html`: miolo das páginas fixas (projetos, sobre).
- `../../ia/dados/`: os dados **sintéticos** dos laboratórios (`alertas.json`, `runbooks.json`, `casos-teste.jsonl`).

## O cenário que atravessa o curso

A **Lumen Pagamentos** é uma fintech fictícia, e o time de segurança dela recebe centenas de alertas por dia. O curso constrói, peça por peça, o **Vigia**, um assistente que faz a triagem desses alertas:

1. Começa como uma chamada simples que resume um alerta.
2. Passa a devolver JSON validado.
3. Ganha ferramentas: `buscar_runbook`, `reputacao_ip`, `historico_login` e `bloquear_sessao`. Esta última tem efeito e exige aprovação humana.
4. Entra num loop.
5. Consulta os runbooks por RAG.
6. Vira servidor MCP.
7. É atacado por prompt injection (alerta `ALR-4830`).
8. Ganha evals com os 50 casos de `casos-teste.jsonl`, rastros, teto de custo e gateway.
9. No fim, vira produto, com métrica de sucesso, LGPD e operação.

Os dados são todos sintéticos:
- usuários `u-1042`;
- IPs de documentação (`203.0.113.x`, `198.51.100.x`, `192.0.2.x`);
- domínio `lumen.example`.

Nunca use nomes, e-mails, CPFs ou empresas reais no cenário.

## Formato de uma trilha (`aulas/0N-id.mjs`)

```js
export default {
  id: 'fundamentos', n: '01', titulo: 'Fundamentos',
  resumo: 'Uma frase sobre o que a trilha cobre.',
  aulas: [ /* aulas, na ordem */ ],
  pratica: [ /* exercícios, ver abaixo */ ],
};
```

### Aula

```js
{
  slug: 'o-que-e-um-agente',          // vira ia/o-que-e-um-agente.html; minúsculas, hífen, sem acento
  titulo: 'O que é um agente',
  nivel: 'Iniciante',                 // 'Iniciante' | 'Intermediário' | 'Avançado'
  min: 12,                            // minutos de leitura estimados (9 a 15)
  resumo: 'Até 155 caracteres; vira a meta description e o texto do cartão.',
  prereq: ['saida-estruturada'],      // "Ajuda ter visto": slugs de aulas anteriores (opcional)
  aprender: ['3 a 4 itens curtos do que a pessoa vai saber fazer'],
  diagrama: {                          // palco animado (opcional, mas quase toda aula deve ter)
    titulo: 'O loop do agente',
    nos: [                             // 3 a 6 nós; tipo dá cor e ícone: llm, codigo, dado ou pessoa
      { id: 'tarefa', tipo: 'dado', rot: 'Tarefa', sub: 'alerta ALR-4821' },
      { id: 'modelo', tipo: 'llm', rot: 'Modelo' }, ...
    ],
    // posição (opcional, em todos os nós ou em nenhum): pos: [coluna 0..3, linha 0..2] em cada nó.
    // Sem pos, os nós seguem uma serpentina de 3 por linha. No celular a grade é girada (coluna vira linha).
    // ligacoes (opcional): [['tarefa', 'modelo'], ...]. Sem elas, liga cada nó ao seguinte (e, com volta: true,
    // o último de volta ao segundo). Seta que passaria por cima de outro nó vira curva sozinha.
    volta: true,
    quadros: [                         // 3 a 7 quadros; cada passo da aula escolhe o seu com `quadro`
      { ativos: ['tarefa', 'modelo'], legenda: 'Frase curta sobre o que acontece neste quadro.',
        msgs: [['tarefa', 'modelo', 'o que houve?']] },   // mensagens que andam pela seta: [de, para, rótulo de até 24 caracteres]
    ],
    // Um nó só aparece no primeiro quadro em que fica ativo ou recebe mensagem ("+ Modelo" no canto do palco).
  },
  passos: [ /* 6 a 9 passos */ ],
  lab: {                               // "No laboratório": prática real com os dados sintéticos
    titulo: 'Meça quantas vezes o resumo muda',
    html: '<p>Instruções do que fazer, com os arquivos de ia/dados/.</p>',
    codigo: [ { titulo: 'variacao.ts', texto: `código sem escapar` } ],   // opcional
    pronto: 'Critério objetivo de quando o lab está feito.',
  },
  perguntas: [ { q: 'Pergunta de fixação?', a: '<p>Resposta.</p>' } ],     // 3 a 5
}
```

### Passo

```js
{
  titulo: 'O modelo não executa nada',
  html: '<p>1 a 3 parágrafos curtos. Pode ter <b>, <i>, <code>, <ul><li>, links para outras aulas (slug.html).</p>',
  chave: 'A ideia-chave do passo em uma frase.',   // obrigatório em todo passo
  fontes: ['anth-agents', 'doc-tooluse'],          // ids de fontes.mjs que sustentam o passo (0 a 3)
  quadro: 2,                                       // índice (0-based) do quadro do diagrama a mostrar neste passo (opcional)
  codigo: { titulo: 'agente.ts', texto: `...` },   // opcional, texto puro (o gerador escapa)
  chute: {                                         // "Chute antes de ver" (1 por aula, num passo antes da explicação)
    pergunta: 'O que acontece se ...?',
    opcoes: ['A', 'B', 'C'],
    certa: 1,
    explica: 'Por que a certa é a certa, em 1 a 2 frases.',
  },
}
```

### Exercício de prática (`pratica`)

```js
{ tipo: 'escolha', aula: 'slug', pergunta: '...', opcoes: ['...'], certa: 0, explica: '...' }
{ tipo: 'ordem', aula: 'slug', pergunta: 'Ponha na ordem certa', itens: ['1º', '2º', '3º', '4º'], explica: '...' }   // itens na ordem CORRETA; a página embaralha
{ tipo: 'bug', aula: 'slug', pergunta: 'Qual linha tem o problema?', linhas: ['linha 1', 'linha 2', ...], certa: 2, explica: '...' }
```

Cada trilha tem de 5 a 8 exercícios, misturando os três tipos.

## Regras de escrita

- Escreva em português do Brasil, com frases curtas e voz ativa. Termos técnicos ficam em inglês (token, embedding, tool use, prompt injection).
- O texto é próprio. Não copie nem parafraseie de perto nenhum curso ou site, e não use travessão (—). Use vírgula, dois-pontos ou ponto.
- Cada passo ensina uma coisa só e mostra o efeito no Vigia.
- Não invente fatos. Números, datas e afirmações sobre empresas só entram se estiverem numa fonte de `fontes.mjs`, e você cita essa fonte no passo. Na dúvida, escreva sem o número.
- Código em TypeScript com `@anthropic-ai/sdk` e Zod, coerente entre as aulas:
  - o modelo vem de `process.env.MODEL ?? "claude-opus-5-5"`;
  - a chave da API fica só no servidor;
  - a entrada do modelo é validada com Zod, as ferramentas ficam numa allowlist e o loop tem teto de voltas;
  - toda ação com efeito exige aprovação humana;
  - erro sem stack trace para o modelo, queries parametrizadas.
- A segurança vem de fábrica: o exemplo certo já é o seguro, e a aula diz por quê.
- Em HTML, use `&lt;` e `&amp;` quando o texto tiver `<` ou `&`. O campo `codigo.texto` é texto puro.
