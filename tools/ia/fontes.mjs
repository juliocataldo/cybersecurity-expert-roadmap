// Bibliografia do IA Expert Guide: toda fonte citada numa aula vem daqui, pelo id.
// Cada URL foi aberta e conferida (título e data) antes de entrar. Mudou de endereço? Corrija aqui, vale para todas as aulas.
// O gerador (tools/build-ia.mjs) falha se uma aula citar um id que não existe.

export const FONTES = {
  // Anthropic: engenharia e pesquisa
  'anth-agents': { t: 'Anthropic, Building effective agents', d: 'dez/2024', u: 'https://www.anthropic.com/engineering/building-effective-agents' },
  'anth-multi': { t: 'Anthropic, How we built our multi-agent research system', d: 'jun/2025', u: 'https://www.anthropic.com/engineering/multi-agent-research-system' },
  'anth-context': { t: 'Anthropic, Effective context engineering for AI agents', d: 'set/2025', u: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents' },
  'anth-tools': { t: 'Anthropic, Writing effective tools for AI agents', d: 'set/2025', u: 'https://www.anthropic.com/engineering/writing-tools-for-agents' },
  'anth-contextual': { t: 'Anthropic, Contextual retrieval', d: 'set/2024', u: 'https://www.anthropic.com/news/contextual-retrieval' },
  'anth-evals': { t: 'Anthropic, Demystifying evals for AI agents', d: 'jan/2026', u: 'https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents' },
  'anth-vend': { t: 'Anthropic, Project Vend: Can Claude run a small shop?', d: 'jun/2025', u: 'https://www.anthropic.com/research/project-vend-1' },
  'anth-misalign': { t: 'Anthropic, Agentic misalignment: how LLMs could be insider threats', d: 'jun/2025', u: 'https://www.anthropic.com/research/agentic-misalignment' },
  'anth-espionage': { t: 'Anthropic, Disrupting the first reported AI-orchestrated cyber espionage campaign', d: 'nov/2025', u: 'https://www.anthropic.com/news/disrupting-AI-espionage' },
  'anth-cc-teams': { t: 'Claude blog, How Anthropic teams use Claude Code', d: 'jul/2025', u: 'https://claude.com/blog/how-anthropic-teams-use-claude-code' },

  // Documentação da API do Claude
  'doc-tooluse': { t: 'Claude Docs, Tool use with Claude', d: 'doc', u: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview' },
  'doc-prompt': { t: 'Claude Docs, Prompt engineering overview', d: 'doc', u: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview' },
  'doc-caching': { t: 'Claude Docs, Prompt caching', d: 'doc', u: 'https://platform.claude.com/docs/en/build-with-claude/prompt-caching' },
  'doc-structured': { t: 'Claude Docs, Structured outputs', d: 'doc', u: 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs' },
  'doc-context': { t: 'Claude Docs, Context windows', d: 'doc', u: 'https://platform.claude.com/docs/en/build-with-claude/context-windows' },
  'doc-tests': { t: 'Claude Docs, Define success criteria and build evaluations', d: 'doc', u: 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests' },
  'doc-halluc': { t: 'Claude Docs, Reduce hallucinations', d: 'doc', u: 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations' },
  'doc-injection': { t: 'Claude Docs, Mitigate jailbreaks and prompt injections', d: 'doc', u: 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks' },
  'doc-embeddings': { t: 'Claude Docs, Embeddings', d: 'doc', u: 'https://platform.claude.com/docs/en/build-with-claude/embeddings' },
  'doc-models': { t: 'Claude Docs, Models overview', d: 'doc', u: 'https://platform.claude.com/docs/en/about-claude/models/overview' },
  'doc-pricing': { t: 'Claude Docs, Pricing', d: 'doc', u: 'https://platform.claude.com/docs/en/about-claude/pricing' },
  'doc-batch': { t: 'Claude Docs, Batch processing', d: 'doc', u: 'https://platform.claude.com/docs/en/build-with-claude/batch-processing' },
  'sdk-ts': { t: 'Anthropic TypeScript SDK (GitHub)', d: 'repo', u: 'https://github.com/anthropics/anthropic-sdk-typescript' },

  // MCP
  'mcp-home': { t: 'Model Context Protocol, What is MCP?', d: 'doc', u: 'https://modelcontextprotocol.io/' },
  'mcp-spec': { t: 'Model Context Protocol, Specification 2025-06-18', d: 'jun/2025', u: 'https://modelcontextprotocol.io/specification/2025-06-18' },
  'mcp-sec': { t: 'Model Context Protocol, Security best practices', d: 'jun/2025', u: 'https://modelcontextprotocol.io/specification/2025-06-18/basic/security_best_practices' },
  'mcp-ts': { t: 'MCP TypeScript SDK (GitHub)', d: 'repo', u: 'https://github.com/modelcontextprotocol/typescript-sdk' },

  // OpenAI
  'oa-guide': { t: 'OpenAI, A practical guide to building agents', d: 'jan/2026', u: 'https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/' },
  'oa-halluc': { t: 'Kalai et al., Why language models hallucinate (arXiv 2509.04664)', d: 'set/2025', u: 'https://arxiv.org/abs/2509.04664' },

  // Segurança e governança
  'owasp-top': { t: 'OWASP, Top 10 for LLM Applications 2025', d: '2025', u: 'https://genai.owasp.org/llm-top-10/' },
  'owasp-01': { t: 'OWASP, LLM01:2025 Prompt Injection', d: '2025', u: 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/' },
  'owasp-02': { t: 'OWASP, LLM02:2025 Sensitive Information Disclosure', d: '2025', u: 'https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/' },
  'owasp-05': { t: 'OWASP, LLM05:2025 Improper Output Handling', d: '2025', u: 'https://genai.owasp.org/llmrisk/llm052025-improper-output-handling/' },
  'owasp-06': { t: 'OWASP, LLM06:2025 Excessive Agency', d: '2025', u: 'https://genai.owasp.org/llmrisk/llm062025-excessive-agency/' },
  'owasp-08': { t: 'OWASP, LLM08:2025 Vector and Embedding Weaknesses', d: '2025', u: 'https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/' },
  'owasp-09': { t: 'OWASP, LLM09:2025 Misinformation', d: '2025', u: 'https://genai.owasp.org/llmrisk/llm092025-misinformation/' },
  'owasp-10': { t: 'OWASP, LLM10:2025 Unbounded Consumption', d: '2025', u: 'https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/' },
  'willison-trifecta': { t: 'Simon Willison, The lethal trifecta for AI agents', d: 'jun/2025', u: 'https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/' },
  'atlas': { t: 'MITRE ATLAS', d: 'base', u: 'https://atlas.mitre.org/' },
  'nist-rmf': { t: 'NIST, AI Risk Management Framework', d: 'jan/2023', u: 'https://www.nist.gov/itl/ai-risk-management-framework' },
  'nist-600': { t: 'NIST AI 600-1, Generative AI Profile', d: 'jul/2024', u: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf' },
  'lgpd': { t: 'Lei 13.709/2018 (LGPD)', d: 'ago/2018', u: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm' },
  'anpd': { t: 'ANPD, Autoridade Nacional de Proteção de Dados', d: 'site', u: 'https://www.gov.br/anpd/pt-br' },

  // Operação
  'otel-genai': { t: 'OpenTelemetry, semantic conventions for GenAI (GitHub)', d: 'repo', u: 'https://github.com/open-telemetry/semantic-conventions-genai' },
  'langfuse': { t: 'Langfuse, documentação', d: 'doc', u: 'https://langfuse.com/docs' },
  'promptfoo': { t: 'promptfoo, Intro', d: 'doc', u: 'https://www.promptfoo.dev/docs/intro/' },
  'pgvector': { t: 'pgvector (GitHub)', d: 'repo', u: 'https://github.com/pgvector/pgvector' },
  'zod': { t: 'Zod, documentação', d: 'doc', u: 'https://zod.dev/' },
  'sre-monitoring': { t: 'Google SRE Book, Monitoring distributed systems', d: '2017', u: 'https://sre.google/sre-book/monitoring-distributed-systems/' },
  'hamel-evals': { t: 'Hamel Husain, Your AI product needs evals', d: 'mar/2024', u: 'https://hamel.dev/blog/posts/evals/' },
  'yan-patterns': { t: 'Eugene Yan, Patterns for building LLM-based systems & products', d: 'jul/2023', u: 'https://eugeneyan.com/writing/llm-patterns/' },
  'weng-agents': { t: "Lilian Weng, LLM powered autonomous agents", d: 'jun/2023', u: 'https://lilianweng.github.io/posts/2023-06-23-agent/' },
  'weng-prompt': { t: 'Lilian Weng, Prompt engineering', d: 'mar/2023', u: 'https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/' },

  // Artigos científicos
  'arx-attention': { t: 'Vaswani et al., Attention is all you need', d: 'jun/2017', u: 'https://arxiv.org/abs/1706.03762' },
  'arx-rag': { t: 'Lewis et al., Retrieval-augmented generation for knowledge-intensive NLP tasks', d: 'mai/2020', u: 'https://arxiv.org/abs/2005.11401' },
  'arx-react': { t: 'Yao et al., ReAct: synergizing reasoning and acting in language models', d: 'out/2022', u: 'https://arxiv.org/abs/2210.03629' },
  'arx-toolformer': { t: 'Schick et al., Toolformer: language models can teach themselves to use tools', d: 'fev/2023', u: 'https://arxiv.org/abs/2302.04761' },
  'arx-cot': { t: 'Wei et al., Chain-of-thought prompting elicits reasoning in LLMs', d: 'jan/2022', u: 'https://arxiv.org/abs/2201.11903' },
  'arx-lost': { t: 'Liu et al., Lost in the middle: how language models use long contexts', d: 'jul/2023', u: 'https://arxiv.org/abs/2307.03172' },
  'arx-judge': { t: 'Zheng et al., Judging LLM-as-a-judge with MT-Bench and Chatbot Arena', d: 'jun/2023', u: 'https://arxiv.org/abs/2306.05685' },
  'arx-greshake': { t: 'Greshake et al., Compromising real-world LLM-integrated applications with indirect prompt injection', d: 'fev/2023', u: 'https://arxiv.org/abs/2302.12173' },

  // Casos reais (também usados em casos.html)
  'caso-klarna': { t: 'Klarna, AI assistant handles two-thirds of customer service chats in its first month', d: 'fev/2024', u: 'https://www.klarna.com/international/press/klarna-ai-assistant-handles-two-thirds-of-customer-service-chats-in-its-first-month/' },
  'caso-github-mcp': { t: 'Invariant Labs, GitHub MCP exploited: accessing private repositories via MCP', d: 'mai/2025', u: 'https://invariantlabs.ai/blog/mcp-github-vulnerability' },
  'caso-slack-ai': { t: 'PromptArmor, Data exfiltration from Slack AI via indirect prompt injection', d: 'ago/2024', u: 'https://promptarmor.substack.com/p/data-exfiltration-from-slack-ai-via' },
  'caso-replit': { t: 'The Register, Replit deleted user’s production database', d: 'jul/2025', u: 'https://www.theregister.com/2025/07/21/replit_saastr_vibe_coding_incident/' },
  'caso-mycity': { t: 'The Markup, NYC’s AI chatbot tells businesses to break the law', d: 'mar/2024', u: 'https://themarkup.org/news/2024/03/29/nycs-ai-chatbot-tells-businesses-to-break-the-law' },
  'caso-amazon-q': { t: 'AWS Security Bulletin AWS-2025-015, Amazon Q Developer extension 1.84', d: 'jul/2025', u: 'https://aws.amazon.com/security/security-bulletins/AWS-2025-015/' },
  'caso-morgan': { t: 'OpenAI, Morgan Stanley uses AI evals to shape the future of financial services', d: 'caso', u: 'https://openai.com/index/morgan-stanley/' },
  'caso-copilot': { t: 'GitHub, Quantifying GitHub Copilot’s impact on developer productivity and happiness', d: 'set/2022', u: 'https://github.blog/news-insights/research/research-quantifying-github-copilots-impact-on-developer-productivity-and-happiness/' },
  'caso-metr': { t: 'METR, Measuring the impact of early-2025 AI on experienced open-source developer productivity', d: 'jul/2025', u: 'https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/' },
  'caso-big-sleep': { t: 'Google Project Zero, From Naptime to Big Sleep', d: 'nov/2024', u: 'https://projectzero.google/2024/10/from-naptime-to-big-sleep.html' },
  'caso-cursor': { t: 'The Register, Cursor AI’s own support bot hallucinated its usage policy', d: 'abr/2025', u: 'https://www.theregister.com/2025/04/18/cursor_ai_support_bot_lies/' },
  'caso-avianca': { t: 'Wikipedia, Mata v. Avianca, Inc.', d: 'jun/2023', u: 'https://en.wikipedia.org/wiki/Mata_v._Avianca,_Inc.' },
  'caso-samsung': { t: 'TechCrunch, Samsung bans use of generative AI tools after internal data leak', d: 'mai/2023', u: 'https://techcrunch.com/2023/05/02/samsung-bans-use-of-generative-ai-tools-like-chatgpt-after-april-internal-data-leak/' },
  'caso-camoleak': { t: 'Legit Security, CamoLeak: critical GitHub Copilot vulnerability leaks private source code', d: 'set/2025', u: 'https://www.legitsecurity.com/blog/camoleak-critical-github-copilot-vulnerability-leaks-private-source-code' },
  'caso-nx': { t: 'StepSecurity, Nx build system package compromised with data-stealing malware', d: 'ago/2025', u: 'https://www.stepsecurity.io/blog/supply-chain-security-alert-popular-nx-build-system-package-compromised-with-data-stealing-malware' },
};
