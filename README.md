# Cyber Expert Guide

Guia de estudos e trilha gamificada para quem está começando em Cyber Security.

**Acesse:** https://juliocataldo.github.io/cybersecurity-expert-roadmap/

O site tem estas partes. A home organiza tudo em três caminhos (**Começar**, **Praticar** e **Me atualizar**), e o menu *Recursos* separa **Ferramentas** (Canivete, HUB Sec, Plataformas, Checklist) de **Atualização** (Radar, Notícias, Eventos).

| Página | Para quê |
|---|---|
| **Guia** (`index.html`, página principal) | Para **ler**: entender a área, por onde começar (fundamentos → OWASP Top 10 → PortSwigger → TryHackMe → roadmap.sh), onde praticar, como montar um laboratório isolado, cursos, podcasts e canais, certificações e combinados. Canivete suíço e Checklist aparecem como entradas curtas que levam às páginas próprias. |
| **Canivete suíço** (`canivete.html` → `utilidades.html`, `osint.html`, `ransomware.html`) | Página que reúne as coletâneas de consulta: **Ferramentas online** (112 utilidades com filtro em 11 categorias — análise de IOCs, threat intel, malware, OSINT, DNS, redes, SSL, **senhas e credenciais**, **ofensivo/OffSec**, referência e dev), OSINT e simuladores de ransomware (Blue Team, avançado). |
| **HUB Sec** (`solucoes.html` → `solucoes-containers.html`, `solucoes-secrets.html`, `solucoes-ia.html`, `solucoes-pentest-ia.html`) | Ferramentas **open source** de segurança que se instala e opera, por tema e camada de defesa, cada tema com **labs para praticar** (diferente do Canivete, que é consulta rápida). Temas: **containers e Kubernetes** (Trivy, Kubescape, kube-bench, Falco, Tetragon, Tracee, Kubernetes Goat), **gestão de segredos** (OpenBao, WrongSecrets), **IA e segurança** (antes em `ia.html`, que redireciona) e **pentest com IA** (agentes e frameworks, com aviso de dual-use). |
| **Checklist** (`checklist.html` + `checklist.js`) | **Checklist de Privacidade** interativo: 18 temas, 233 hábitos em 3 níveis (Essencial/Opcional/Avançado), progresso salvo no navegador e export em PDF. Adaptação PT-BR do projeto open source de Alicia Sykes ([personal-security-checklist](https://github.com/Lissy93/personal-security-checklist)), conteúdo sob **CC BY-NC-SA 4.0**. |
| **Glossário** (`glossario.html`) | 100 siglas e termos (SIEM, EDR, IOC, TTP, CVE, KEV, SQLi, IAM, LGPD, prompt injection...) explicados em português para quem está começando, com busca e filtro por área (o mesmo `guia.js` das Plataformas). Cada termo tem um `id` (`glossario.html#g-siem`) e, quando existe, um link "No site" para onde o tema aparece. Está no menu Recursos, na home e na trilha. |
| **Trilhas** (`trilhas.html` → `trilha.html`) | Hub de caminhos: um **box destacado "Trilha gamificada"** (abre `trilha.html`: 12 fases, 65 missões, checkpoints, XP, níveis e conquistas, progresso no navegador) e as **trilhas por função** (SOC, Pentester, GRC, Cloud, DFIR, AppSec/DevSecOps, esta levando ao subsite DevSecOps) com tempo, certs, onde aprender e vídeos do YouTube. Cada função leva à sua página de **preparação para entrevista** (`entrevistas.html` é o índice; `entrevista-soc.html`, `-pentest`, `-grc`, `-cloud`, `-dfir`): o que as vagas pedem, perguntas em autoteste, cenários, exercício prático, comportamentais, plano de 7 dias e perguntas para o entrevistador, com a data da pesquisa visível. |
| **Notas** (no menu; arquivo `artigos.html`, mantido para não quebrar links, + `artigo-*.html`, gerados por `tools/build-artigos.mjs` a partir de `artigos/*.md`) | Estudos de caso de segurança escritos em português, do zero (primeiro: *Como uma câmera IP barata vira porta de entrada*, IoT, inspirado no estudo de Zoltan Balazs, com crédito à fonte). A mesma página lista as **notas da Teia** (as do vault `notas-cyber`) e leva ao grafo. Veja "Artigos (Markdown → site)" abaixo. |
| **Roadmaps** (`roadmap.html`) | O **fluxo de Ethical Hacking** (caixas e setas, estilo roadmap.sh): 12 estágios do fundamento ao pentester, cada um com seus temas. SVG inline (cores embutidas, à prova de cache) gerado por `gen_roadmap.py`; conteúdo próprio. Saiu do menu: entra pelo cartão **Roadmap** em *Trilhas* (e pela home), para não competir com as trilhas por função. |
| **Radar** (`radar.html`, gerado por `tools/build-radar-brasil.mjs`; segunda tela `radar-casos.html`, gerada por `tools/build-radar.mjs` via Vexday, com os casos citados e as KEV; `radar-brasil.html` só redireciona) | Primeira tela: **ransomware no mundo, com o Brasil em destaque**, **sem identificar vítimas**. **Mapa-múndi** de menções por país (globo com grade, sem filtros), ranking de países (com menções por milhão de habitantes), Brasil x mundo por setor, grupos mais ativos, **ferramentas e CVEs usados por grupos** (matrizes do BushidoUK), foco no Brasil (mês, setor, grupo, ano) e **mapa do Brasil** com comunicações à ANPD por estado. Fontes: [Ransomware.live](https://www.ransomware.live) (uso não comercial, com atribuição), Banco Mundial (população, CC BY 4.0), Natural Earth (domínio público), BushidoUK (CC BY 4.0), ANPD e IBGE. Código próprio e sem dependências; um GitHub Action diário (`radar-brasil.yml`) atualiza, e uma trava aborta a publicação se aparecer texto fora da lista autorizada, país ou recorte com menos de 3 casos. Dados de apoio versionados em `tools/data/` (`node tools/gen-mapa-mundo.mjs` e `node tools/referencias.mjs` regeneram o mapa e as referências; ANPD é transcrita à mão: veja `tools/ANPD-ATUALIZAR.md` e rode `node tools/anpd.mjs`). |
| **Notícias** (`noticias.html`, gerada por `tools/build-noticias.mjs`) | Item próprio do menu Recursos, ao lado do Radar. **Destaques comentados** (`tools/data/noticias.json`): o que aconteceu, vetor, impacto de negócio, o que aprender e selo de status (confirmado, relatado pela empresa, alegado, em apuração), sempre com link para a fonte; primeiro destaque: o roubo da Binance (entrevista falsa e IA interna abusada). **Manchetes** do [The Hacker News](https://thehackernews.com), pelo RSS público, atualizadas **1x por dia** pelo Action `noticias.yml`: só título, link e data (nunca o texto da matéria), com histórico de 150 itens em `tools/data/noticias-historico.json`. A trava barra link fora de `thehackernews.com`, texto com marcação e feed cortado. Para adicionar um destaque, edite `noticias.json` (campos validados por `tests/validar-noticias.mjs`). |
| **Teia**, dentro de Notas (`teia.html` + `teia.js` + `notas/`) | **Segundo cérebro**: grafo interativo das minhas notas (Obsidian) e páginas por nota com backlinks. Gerado por `tools/build-notas.mjs` a partir de um vault de markdown (`publish: true`). Veja "Teia" em *Para o professor*. |
| **DevSecOps Expert Guide** (`devsecops/`: `index.html`, `trilha.html`, `guia.html`, `pipeline.html`, `deploy.html`, `ferramentas.html`, `sobre.html`) | Site irmão em `/devsecops/`, com o mesmo visual (usa `../styles.css` e `../tema.js`) e menu próprio: uma **trilha em 7 etapas** (fundamentos → containers → DevSecOps → pipeline → deploy → SRE → entrevista, cada uma com Estude / Pratique / Pronto quando, para quem está no subsite não cair nas trilhas de carreira do Cyber), o ciclo em 7 etapas e o controle de cada uma, frameworks (NIST SSDF, SAMM, DSOMM, SLSA, ASVS, OWASP Top 10 CI/CD), métricas, um pipeline comentado em GitHub Actions (gates, política de bloqueio e exceções, hardening do próprio pipeline) 18 ferramentas open source de segurança com 5 labs uma página de **Containers e deploy** (Docker x Kubernetes e Rolling x Blue-Green x Canary em diagramas HTML/CSS, sem imagem, com a segurança de cada peça e manifestos de Deployment e Argo Rollouts) A etapa de SRE da trilha aponta para o SRE Expert Guide (a antiga `devsecops/sre.html` redireciona pela 404 para `sre/fundamentos.html`, com as mesmas âncoras). Tem um Sobre próprio, para quem clica na byline não sair do subsite. As páginas entram no `bump-css` e nos testes de CSP e de versão. |
| **SRE Expert Guide** (`sre/`: `index.html`, 10 capítulos `fundamentos`, `arquitetura`, `opentelemetry`, `collector`, `backends`, `ingestao`, `saas-ou-self-hosted`, `operacao`, `seguranca`, `caso-migracao` e `ferramentas.html`) | Site irmão em `/sre/`, HTML estático com o mesmo visual e menu próprio (os capítulos ficam no menu **Capítulos**). Do SLO à plataforma de observabilidade: fundamentos de SRE, uma **arquitetura de referência com diagrama SVG animado** (SMIL, sem script; some com `prefers-reduced-motion`), OpenTelemetry na aplicação, o Collector a fundo, Loki, Tempo e Mimir, o que coletar e como medir, SaaS ou self-hosted, operação, segurança da telemetria e um **estudo de caso fictício** de migração em 7 dias. Todo o conteúdo é genérico e com exemplos inventados: **nunca use nomes, números, hosts ou custos de um ambiente real**. Cada capítulo tem anterior/próximo (`.sre-pag`); 13 ferramentas, 4 labs (um com a imagem `grafana/otel-lgtm` presa a 127.0.0.1), cheat-sheet e glossário em `ferramentas.html`. |
| **IA Expert Guide** (`ia/`: `index.html`, `trilha.html`, 28 aulas `<slug>.html`, `praticar.html`, `casos.html`, `projetos.html`, `sobre.html`; dados sintéticos em `ia/dados/`) | Quarto site irmão, em `/ia/`, com o mesmo visual e menu próprio: um **curso de 28 aulas curtas (9 a 15 min) em 5 trilhas** (Fundamentos, Construindo o agente, Arquiteturas agênticas, Confiança em produção, Do protótipo ao produto). Cada aula anda **passo a passo** (Voltar/Próximo, setas do teclado, ou "a aula inteira em texto"), com ideia-chave e fontes em cada passo, um **"chute antes de ver"**, **palco animado** ao lado do passo (nós por tipo, mensagens andando pelas setas, peças que entram aos poucos, barra de passos com nome), com pausa e versão em texto, **laboratório** com os dados sintéticos (`alertas.json`, `runbooks.json`, `casos-teste.jsonl` com 50 casos de eval) e perguntas para fixar. Um mesmo caso atravessa o curso: o Vigia, assistente de triagem de alertas de uma fintech fictícia. Tem ainda **progresso por aula** e **prática** (exercícios de escolher, ordenar e achar o bug, com exercício do dia e sequência de dias), ambos só no `localStorage`; **busca de aulas com Ctrl/⌘+K**; **"Como fazem na prática"**, com 20 casos reais conferidos na fonte; e **Projetos**. Todas as fontes citadas vêm de `tools/ia/fontes.mjs`, com URLs conferidas. **Gerado**: edite `tools/ia/` (formato em `tools/ia/LEIAME.md`) e rode `node tools/build-ia.mjs`. O comportamento vem de `ia-curso.js`, e o `ia-catalogo.js` é gerado. Sem JS, a aula aparece inteira e as respostas ficam em `<details>`. |
| **Portfólio** (`portfolio.html`) | Página de trabalho aplicado (resposta a incidentes, assessment com NIST CSF 2.0, arquitetura, pentest agêntico, observabilidade e treinamento), com casos anonimizados e FAQ em `<details>` (`.faq`, `.faq-item`). Fica fora do menu de propósito: só se chega pelo botão e pelo bloco "Trabalho aplicado" do Sobre. CTAs são links (a CSP bloqueia formulário). |
| **Sobre** (`sobre.html` + `assets/julio.webp`) | Quem escreve o site: bio, frentes de atuação (AppSec, DevSecOps, plataforma, observabilidade/SRE, resposta a incidentes) e links. A home mostra um bloco "Por Julio Cataldo" que leva até aqui. A foto é servida do próprio site (a CSP só aceita imagens locais, e um link do LinkedIn expiraria e avisaria o LinkedIn de cada visita). |
| **Sugestões** (`sugestoes.html` + `sugestoes.js`) | Community board: formulário que gera uma **issue pré-preenchida no GitHub** (o site é estático, sem servidor), onde a comunidade comenta e vota. |

> Atividade formativa, **sem nota**.

**Cache do navegador (CSS, scripts e dados):** o servidor guarda esses arquivos por 4 horas, então os links levam uma versão (`styles.css?v=<hash>`, `guia.js?v=<hash>`, `teia-data.js?v=<hash>`); sem isso, quem já visitou vê a página nova com arquivo antigo (a Teia chegou a mostrar as notas de exemplo, com links que davam 404). Depois de mexer em `styles.css` ou em qualquer `.js`, rode `node tools/bump-css.mjs`; `node tests/validar-css-versao.mjs` avisa se esquecer. Os geradores calculam a versão sozinhos, e o da Teia atualiza o `teia-data.js` em `teia.html` a cada publicação.

**Grafo da Teia:** a física fica em `teia-layout.js` (Fruchterman-Reingold, com distância e altura que escalam com o número de notas); notas sem nenhuma ligação ficam numa faixa organizada embaixo do grafo, e só as mais conectadas mostram o nome fixo (as demais, ao passar o mouse). `node tests/validar-teia-layout.mjs` garante que 7, 30, 85 e 300 notas ficam espalhadas, também em 360 px.

**Cota da Vexday (segunda tela do Radar):** o plano gratuito dá **50 requisições por dia e 10 por minuto, somando todas as chaves da conta**. O cliente (`tools/vexday-lib.mjs`) usa no máximo 14 por execução, 1 chamada a cada 7 s e para de chamar ao primeiro sinal de limite; o Action `radar.yml` roda 2x por dia (no máximo 28 de 50) e **não tem gatilho por push**. Se a API não devolver dados suficientes, a página anterior é mantida. Para atualizar à mão: Actions > Radar (Vexday) > Run workflow (gasta até 14 da cota do dia). `node tests/validar-vexday.mjs` falha se o consumo deixar de caber na cota.

**CSP:** todas as páginas usam a mesma política (`script-src 'self'` mais o host do Cloudflare Web Analytics, e `connect-src` só para o próprio site — o beacon envia para `/cdn-cgi/rum` no mesmo domínio — e o destino dele), sem `unsafe-inline`. `node tests/validar-csp.mjs` falha se alguma página ou gerador divergir. O script inline que o Cloudflare injeta para detecção de bots (JavaScript Detections) continua bloqueado de propósito: ele muda a cada requisição e só liberaria com `unsafe-inline`.

**SEO e preview de compartilhamento:** toda página tem `canonical` e Open Graph (título, descrição e a imagem `assets/og.png`, 1200x630), montados a partir do próprio `<title>` e da meta description, num bloco entre `<!-- seo -->` e `<!-- /seo -->`. Os geradores aplicam o bloco sozinhos (`tools/seo-lib.mjs`); depois de criar ou renomear uma página estática, rode `node tools/seo.mjs`, que também regera o `sitemap.xml`. O `robots.txt` aponta o sitemap, e a `404.html` (servida pelo GitHub Pages em qualquer caminho, por isso só com links absolutos) redireciona endereços antigos de notas renomeadas pelo `404.js`. `node tests/validar-seo.mjs` falha se faltar o bloco, se ele estiver desatualizado ou se o sitemap não bater.

**Menu Guias:** o cabeçalho dos quatro sites (Cyber, DevSecOps, SRE e IA) tem o menu **Expert Guides**, que leva de qualquer página para qualquer guia e marca o atual; a home tem a seção "Quatro guias". O menu vem de `tools/guias-lib.mjs` e entra junto com o bloco de SEO (`aplicarSeo`), então os geradores e os Actions o mantêm sozinhos. Página estática nova: `node tools/seo.mjs`. `tests/validar-guias.mjs` confere todas as páginas.

**Trava de dados de ambiente real nas notas:** além de segredos e rascunhos, `tools/producao-lib.mjs` retém a nota com CPF válido ou com algum termo da lista de bloqueio (secret `NOTAS_BLOQUEIO` no Action: domínios, hostnames e contas da empresa, separados por vírgula; fica fora do repositório público). IP público fora das faixas de documentação (RFC 5737) não bloqueia, mas gera aviso no log. Nunca registra o valor encontrado, só o tipo e a linha. Testado por `node tests/validar-producao.mjs`.

**Aprofunde (trilha → site):** as missões da trilha podem ter o campo `aprofunde` com páginas do próprio site (nota, HUB Sec, entrevista, Radar), mostradas como "Aprofunde no site". É a ponte entre a trilha de iniciante e o conteúdo especializado. `node tests/validar-trilha.mjs` exige ao menos uma por fase e confere se cada página e âncora existe.

**Links:** `node tests/validar-links-internos.mjs` confere offline todo link interno de todas as páginas (arquivo e âncora; `trilha.html#F05` vale se a fase existe). Os links externos são testados toda segunda pelo Action `links.yml` (`tools/verificar-links.mjs`, 8 conexões por vez): 404/410 ou nome sem endereço no DNS fazem o job falhar e o GitHub avisa por e-mail; site que recusa robôs (401/403/429/999) e erro de rede passageiro só aparecem no resumo do run. As notas da Teia ficam de fora.

**Busca e painel de progresso:** `busca.html` busca em todo o site (páginas, seções com âncora, glossário, fases e missões da trilha, notas) a partir de um índice pronto, `busca-data.js`, gerado por `node tools/build-busca.mjs` (o Action das notas regera sozinho). As páginas atualizadas por outros Actions (Notícias, Radar, Eventos) entram só com título e descrição, para o índice não envelhecer a cada rodada. Na home, o campo de busca leva para `busca.html?q=` e o painel "Continue de onde parou" (`home.js`) lê um resumo que a trilha grava no navegador (`cyber-roadmap-v1-resumo`), tratado como entrada não confiável. `node tests/validar-busca.mjs` confere se o índice está em dia, se cada resultado aponta para página e âncora que existem e se nada monta HTML a partir de texto.

## Como usar a trilha
1. Abra a **Trilha** e comece pela fase **00. Base de lançamento**.
2. Cada fase tem **missões** (estudo, prática e chefões, que são os labs da disciplina) e um **checkpoint** de 3 questões.
3. Marque as missões que concluir e responda o checkpoint. Cada questão só pode ser respondida **uma vez**, então leia a explicação.
4. Conclua **60%** das missões de uma fase para **desbloquear a próxima**.
5. Use **Progresso → Exportar .json** de vez em quando. Se trocar de computador, use **Importar** para continuar de onde parou.

| Ação | XP |
|---|---|
| Missão de estudo | +10 |
| Missão prática | +20 |
| Chefão (lab da disciplina) | +50 |
| Acerto no checkpoint | +10 |
| Fase concluída | +30 de bônus |

Níveis: Recruta → Aprendiz → Sentinela → Analista Jr. → Analista → Especialista → Referência → **Lenda da Cyber**.

## As fases
| # | Fase | Chefões |
|---|---|---|
| 00 | Base de lançamento: ética, lei e laboratório | |
| 01 | Fundamentos de computação | |
| 02 | Redes | |
| 03 | Linux e terminal | |
| 04 | Python para segurança | |
| 05 | Princípios e criptografia | |
| 06 | Segurança de aplicações web | [Threat Modeling Lab](https://github.com/juliocataldo/threat-modeling-lab), [Supply Chain Lab](https://github.com/juliocataldo/supply-chain-lab) |
| 07 | Blue Team e SOC | [SOC Lab 1 e 2](https://github.com/juliocataldo/soc-lab) |
| 08 | Red Team: introdução | |
| 09 | Segurança em nuvem | |
| 10 | Governança, risco e compliance | |
| 11 | Carreira | |

## Ética (leia antes de começar)
Pratique **só** no que é seu ou em plataformas feitas para isso: VMs, labs, CTFs, PortSwigger Academy, TryHackMe, OverTheWire, picoCTF, Juice Shop local e `scanme.nmap.org`.
Invadir dispositivo alheio sem autorização é crime no Brasil (Lei 12.737/2012, art. 154-A do Código Penal).

## Privacidade
O site é estático: não tem servidor, login nem cookies; usa só o Cloudflare Web Analytics (métricas agregadas, sem cookies). O progresso fica no `localStorage` do navegador. O nome é opcional e só vai no arquivo que a própria pessoa exportar.

---

## Para o professor

### Editar o guia
O guia é HTML estático em **`index.html`**: cada seção está marcada com um comentário (`<!-- 01 -->`, `<!-- 02 -->`...). Para incluir uma plataforma, copie um `<a class="card">` e troque os textos. As coletâneas com filtro agora são páginas próprias — **`utilidades.html`** (Ferramentas online) e **`osint.html`** —; para incluir uma ferramenta, copie um `<a class="card tool" data-cat="...">` dentro do bloco certo, com `data-cat` igual a uma das categorias dos botões de filtro (o `guia.js` cuida da busca e do filtro). A `utilidades.html` é gerada pelo script `gen.py` (no scratchpad da sessão) a partir de uma lista curada; dá para editar o HTML direto ou regerar. Na seção 01, cada área tem um botão (`role="tab"`) e um painel (`role="tabpanel"`); o `guia.js` só alterna entre eles e roda o teste rápido. Sem JavaScript, todos os painéis aparecem abertos.

### Editar o checklist
Todo o conteúdo do **Checklist de Privacidade** está no objeto `CHECKLIST` em **`checklist.js`** (18 categorias → itens com `nivel` e descrição). Não renomeie ids já publicados (o progresso é salvo por id). Depois de editar, rode o validador (confere 18 categorias, ids únicos e níveis válidos):
```
node tests/validar-checklist.mjs
```
O conteúdo é adaptado do projeto open source de Alicia Sykes sob **CC BY-NC-SA 4.0**: ao republicar, mantenha o crédito e a mesma licença (uso não comercial).

### Editar a trilha
Todo o conteúdo da trilha está em **`trilha.js`**. Dá para mudar textos, links, XP, níveis, a regra de desbloqueio (`desbloqueioPct`) e acrescentar fases ou missões sem mexer no código.

- **Não renomeie ids já publicados** (`F03-M2`, `F03-Q1`...). O progresso dos alunos é salvo por id.
- Para incluir uma missão, use o próximo id livre da fase (ex.: `F03-M6`).
- Depois de editar, rode o validador. Ele confere ids, gabarito (equilíbrio entre A/B/C/D e viés de tamanho da alternativa certa) e links:
  ```
  node tests/validar-trilha.mjs
  ```

### Ver o progresso da turma
O arquivo exportado pelo aluno usa o mesmo formato (`schema: 1`, `lab: "roadmap"`) dos labs. No painel da turma, ele mostra quais fases foram concluídas e **quais questões a turma mais errou**.

O progresso é autodeclarado (o aluno marca as missões), então serve para diagnóstico, não para nota.

### Teia (notas do Obsidian → site)
A página **Teia** (`teia.html`) é um grafo das minhas notas, ligado às páginas em `notas/`. Tudo é gerado por `tools/build-notas.mjs` (Node, zero dependências) a partir de um vault de markdown.

**Rodar local:** `node tools/build-notas.mjs` — lê de `./vault/` (ignorado no git) ou, se não existir, de `tools/sample-vault/` (notas de exemplo). Gera `teia-data.js` e `notas/*.html`. Só entram notas com `publish: true` no frontmatter. Suporta `# títulos`, listas, `**negrito**`/`*itálico*`/`` `código` ``, blocos ```` ``` ````, citações, links e **`[[wikilinks]]`** (e `[[Nota|texto]]`); as tags vêm do frontmatter.

**Publicar do Obsidian (sem terminal):**
1. Crie um repositório **`notas-cyber`** no GitHub (público; se privado, veja abaixo).
2. No Obsidian: **Community plugins → Obsidian Git**; aponte o remote para esse repo e ligue o backup automático (ou use "Backup now"). Publicar = salvar.
3. Marque as notas públicas com frontmatter:
   ```
   ---
   title: Minha nota
   publish: true
   tags: [web, defensivo]
   ---
   ```
4. O Action `/.github/workflows/notas.yml` puxa o `notas-cyber` para `vault/`, roda o gerador e commita `teia-data.js` + `notas/`. Ele dispara manualmente, toda segunda-feira (06:00 em Brasília) e quando o repo de notas avisar (veja o passo 5 para atualizar na hora).
5. **(opcional) Atualização instantânea:** no `notas-cyber`, adicione um workflow que chama o `repository_dispatch` do site ao dar push (precisa de um PAT no secret `SITE_DISPATCH_TOKEN`):
   ```yaml
   on: { push: { branches: [main] } }
   jobs:
     ping:
       runs-on: ubuntu-latest
       steps:
         - run: |
             curl -X POST -H "Authorization: token ${{ secrets.SITE_DISPATCH_TOKEN }}" \
               -H "Accept: application/vnd.github+json" \
               https://api.github.com/repos/juliocataldo/cybersecurity-expert-roadmap/dispatches \
               -d '{"event_type":"notas-update"}'
   ```
6. **Repo de notas privado (recomendado):** o `notas.yml` já usa o secret `NOTAS_TOKEN`. Crie um token **fine-grained** só para o repo de notas, com *Contents: Read-only* e validade definida (renove antes de vencer), e guarde em Settings > Secrets and variables > Actions do site como `NOTAS_TOKEN`. Sem o secret, o Action usa o token padrão (basta o repo ser público).

**Antes de publicar (importante):**
- `publish: true` é o único filtro: **toda** nota com essa linha vai para o site público. Marque só o que você quer mesmo publicar (conteúdo de trabalho, de clientes ou de terceiros não deve sair).
- **Segredos:** o gerador retém (não publica) a nota que contiver um formato conhecido de credencial (token do Google, chave da AWS, segredo do Azure AD, chave privada, JWT, token do GitHub, etc.) e avisa no log do Action o título, o tipo e a linha, **nunca o valor**. Isso é uma segunda barreira: a primeira é o push protection do GitHub, que também bloqueia o push do site se algo escapar. Se uma nota for retida, tire o valor do texto e, se a credencial for real, **revogue-a** (ela já está no histórico do repositório de notas).
- **Rascunhos ficam fora:** nota sem título (`Untitled`, `Sem título`) ou com menos de 120 caracteres de texto (sem contar links, URLs e campos `Type:`/`Skills:`) não é publicada, e o log do Action lista o título com um aviso. Regra em `tools/rascunho-lib.mjs`, testada por `node tests/validar-rascunho.mjs`.
- Imagens (`![[foto.png]]`) ainda não são publicadas: o embed é omitido da página. Notas com o mesmo título em pastas diferentes ganham um sufixo no endereço (`-2`).
- Arquivos do Windows (CRLF/BOM) e blocos de código no meio da linha são aceitos; uma nota que o renderizador não conseguir processar é pulada com aviso em vez de derrubar o build.

> Só as notas `publish: true` saem. O resto do vault (privado) nunca é publicado — o `vault/` fica no `.gitignore`.

### Artigos (Markdown → site)
Os artigos ficam em `artigos/<nome>.md` e viram `artigo-<nome>.html` mais um card em `artigos.html` (`node tools/build-artigos.mjs`). A mesma página lista as notas da Teia lendo o `teia-data.js`, então um Action (`notas.yml`) regenera tudo quando o vault ou os artigos mudam.

**Escrever um artigo:** crie `artigos/meu-artigo.md` (nome em minúsculas, com hífens):
```
---
title: Título do artigo
publish: true
date: 2026-11-09
eyebrow: Artigo · estudo de caso
categoria: Estudo de caso · Web
resumo: Uma ou duas frases para o card (20 a 400 caracteres).
meta: Leitura de ~5 min · tema: ... Pode ter [links](https://exemplo.com).
credito: Opcional: crédito à fonte, no rodapé do artigo.
pagina: Opcional: título curto da aba
descricao: Opcional: descrição para buscadores (20 a 300 caracteres).
listar: false   # opcional: o artigo fica no ar, mas não aparece na lista de artigos.html
---

Parágrafo de abertura.

# Seção (vira h2)

- lista, **negrito**, *itálico*, `código`

## Subseção (vira h3)
```
`# ` é uma seção (h2) e `## ` uma subseção (h3); o título (h1) vem do frontmatter. Links: `https://` abrem em nova aba; links internos só no formato `pagina.html#ancora`. HTML cru no texto vira texto. `publish: false` (ou apagar o arquivo) tira o artigo do ar. Depois de salvar, rode `node tools/build-artigos.mjs` e `node tests/validar-artigos.mjs`, ou só faça o commit: o Action gera as páginas.

**Notas na página Notas (`artigos.html`):** a página tem um só título e uma só introdução enquanto nenhum artigo estiver listado; se algum artigo voltar a ser listado, ela ganha as seções "Estudos de caso" e "Notas e a Teia". As notas vêm do `teia-data.js` e aparecem como **cartões com busca e filtros** (o mesmo filtro da página Plataformas, via `guia.js`): campo de busca sem acento e sem diferenciar maiúsculas, botões por **pasta** (a pasta de 1º nível do vault; notas na raiz ficam em "Geral"), botões por **assunto** (as tags mais usadas, a partir de 2 notas) e contador. Cada cartão mostra pasta, título, um resumo em texto puro (primeiras linhas da nota, sem metadados como `Type:`/`Skills:`), tags e o número de conexões. As tags podem estar no formato do Obsidian (lista em linhas), `[a, b]` ou separadas por vírgula. Sem JavaScript, os controles ficam ocultos e todas as notas aparecem. A seção "Estudos de caso e textos" só aparece quando há algum artigo com `listar` diferente de `false`. Enquanto o vault `notas-cyber` estiver vazio, a Teia e a lista usam as notas de exemplo (`tools/sample-vault/`) e mostram o aviso "Notas de exemplo"; ao publicar a primeira nota real, as de exemplo saem e o aviso some.

### Publicação
GitHub Pages servindo a branch `main`, pasta raiz. O arquivo `.nojekyll` desliga o processamento do Jekyll.

## Próximos passos (no radar)
- [ ] Fases avançadas: análise de malware, threat intelligence, forense digital, mobile, IoT/ICS
- [ ] Ramificações por especialização depois da fase 6 (Blue, Red, GRC, Cloud)
- [ ] Banco maior de questões, sorteadas por aluno
- [ ] Verificação automática de links quebrados (GitHub Actions)
- [ ] Ranking opcional da turma, com backend (Apps Script) e avaliação de LGPD
- [ ] Certificado de conclusão da trilha

## Créditos
Conteúdo original, em português. A estrutura de fases foi inspirada em:
- [Cybersecurity Mastery Roadmap](https://github.com/Hamed233/Cybersecurity-Mastery-Roadmap), de Hamed233
- [CyberSecurity RoadMap](https://jansen-moreira.notion.site/CyberSecurity-RoadMap-1123f61008cd806e9ae8d6c57bc5d2d9), de Jansen Moreira

Os links de estudo apontam para os sites oficiais de cada projeto, plataforma ou norma.
