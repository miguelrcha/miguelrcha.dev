// Roadmaps shown in the "Roadmap" section of the home page and at /roadmap/[slug].
// To add a roadmap, add an entry to ROADMAPS. Each stage shows its topics as
// cards on both sides of the stage node (first half on the left, rest on the right).

/** Portuguese version of a title/description. English is the default text. */
export type Translation = { title: string; description?: string };

export type RoadmapResource = {
  title: string;
  url: string;
  type: "video" | "doc";
  /** YouTube video id, used for the thumbnail of video resources. */
  youtubeId?: string;
};

export type RoadmapTopic = {
  title: string;
  pt?: Translation;
  description: string;
  tags?: string[];
  resources?: RoadmapResource[];
};

export type RoadmapProject = {
  title: string;
  pt?: Translation;
  description: string;
  skills: string[];
};

export type RoadmapStage = {
  title: string;
  pt?: Translation;
  topics: RoadmapTopic[];
  /** Hands-on project ideas to practice what the stage covers. */
  projects?: RoadmapProject[];
};

export type Roadmap = {
  slug: string;
  title: string;
  pt?: Translation;
  /** Short name used on the tab switcher. */
  shortTitle: string;
  description: string;
  tags: string[];
  status: string;
  stages: RoadmapStage[];
};

const yt = (title: string, youtubeId: string): RoadmapResource => ({
  title,
  url: `https://www.youtube.com/watch?v=${youtubeId}`,
  type: "video",
  youtubeId,
});

const doc = (title: string, url: string): RoadmapResource => ({ title, url, type: "doc" });

export const ROADMAPS: Roadmap[] = [
  {
    slug: "ai-engineer",
    title: "AI Engineer Roadmap",
    pt: { title: "Roadmap de AI Engineer" },
    shortTitle: "AI Engineer",
    description:
      "AI Engineer from LLM fundamentals and prompt engineering to RAG, AI agents, evals and shipping AI into real business workflows.",
    tags: ["LLMs", "AI Agents", "RAG"],
    status: "In progress",
    stages: [
      {
        title: "Foundations",
        pt: { title: "Fundamentos" },
        topics: [
          {
            title: "Tokens",
            pt: { title: "Tokens", description: "As APIs cobram, limitam e cortam por token, não por palavra. O modelo lê pedaços de texto (subpalavras), e textos em português costumam gastar mais tokens que em inglês. Saber contar tokens é saber o que cabe e quanto custa." },
            description:
              "APIs bill, limit and truncate by token, not by word. Models read chunks of text (subwords), and non-English text usually costs more tokens. Counting tokens means knowing what fits and what it costs.",
            tags: ["tiktoken", "Token counting"],
            resources: [
              yt("Andrej Karpathy — Let's build the GPT Tokenizer", "zduSFxRajkE"),
              doc("Claude Docs — Token counting", "https://docs.anthropic.com/en/docs/build-with-claude/token-counting"),
              doc("tiktoken (OpenAI)", "https://github.com/openai/tiktoken"),
            ],
          },
          {
            title: "Temperature and top-p",
            pt: { title: "Temperatura e top-p", description: "Parâmetros de amostragem controlam o quão aleatória é a resposta. Temperatura baixa para extração e classificação, mais alta para escrita criativa. Mude um de cada vez." },
            description:
              "Sampling parameters control how random the output is. Low temperature for extraction and classification, higher for creative writing. Change one at a time.",
            tags: ["Sampling"],
          },
          {
            title: "Prompting",
            pt: { title: "Prompting", description: "Instruções claras, exemplos (few-shot), papéis e um formato de saída bem definido. A maioria dos problemas de qualidade se resolve com um prompt melhor antes de qualquer outra coisa." },
            description:
              "Clear instructions, examples (few-shot), roles and a well-defined output format. Most quality problems are solved with a better prompt before anything else.",
            tags: ["Few-shot", "System prompt", "Chain of thought"],
            resources: [
              doc("Claude Docs — Prompt engineering overview", "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview"),
              doc("Prompt Engineering Guide", "https://www.promptingguide.ai"),
            ],
          },
          {
            title: "Fine-tuning",
            pt: { title: "Fine-tuning", description: "Treinar o modelo com os seus próprios exemplos. Útil para estilo e tarefas específicas, mas tente prompting e RAG antes: são mais baratos e mais fáceis de mudar." },
            description:
              "Training a model further on your own examples. Useful for style and narrow tasks, but try prompting and RAG first: they are cheaper and easier to change.",
            tags: ["LoRA", "PEFT"],
            resources: [doc("Hugging Face — PEFT", "https://huggingface.co/docs/peft")],
          },
          {
            title: "Context window",
            pt: { title: "Janela de contexto", description: "O máximo de tokens que o modelo vê de uma vez: system prompt, histórico, documentos e a resposta. Tudo o que você envia disputa esse espaço." },
            description:
              "The maximum number of tokens the model sees at once: system prompt, history, documents and the answer. Everything you send competes for that space.",
            tags: ["Long context"],
          },
          {
            title: "Hallucination",
            pt: { title: "Alucinação", description: "Modelos geram texto fluente mesmo quando não sabem a resposta. Baseie as respostas em fontes, permita \"não sei\" e valide as saídas." },
            description:
              "Models produce fluent text even when they don't know the answer. Ground responses in sources, allow \"I don't know\" and validate outputs.",
            tags: ["Grounding", "Citations"],
          },
          {
            title: "Structured output",
            pt: { title: "Structured output", description: "Peça JSON seguindo um schema para o seu código conseguir ler a resposta com segurança. Valide com bibliotecas como Pydantic ou Zod." },
            description:
              "Ask for JSON that follows a schema so your code can parse the answer reliably. Validate with libraries like Pydantic or Zod.",
            tags: ["JSON Schema", "Pydantic", "Zod"],
            resources: [doc("Instructor — structured outputs for LLMs", "https://python.useinstructor.com")],
          },
          {
            title: "Embeddings",
            pt: { title: "Embeddings", description: "Vetores que representam o significado de um texto. Textos parecidos ficam próximos, o que permite busca semântica, agrupamento e RAG." },
            description:
              "Vectors that represent the meaning of text. Similar texts end up close to each other, which powers semantic search, clustering and RAG.",
            tags: ["Vectors", "Similarity"],
            resources: [
              yt("3Blue1Brown — Transformers, the tech behind LLMs", "wjZofJX0v4M"),
              doc("Sentence Transformers", "https://www.sbert.net"),
            ],
          },
        ],
        projects: [
          {
            title: "Token and cost calculator",
            pt: { title: "Calculadora de tokens e custo", description: "Um app web onde você cola um prompt, escolhe um modelo e vê a quantidade de tokens e o custo estimado da requisição e da resposta." },
            description: "A small web app where you paste a prompt, pick a model and see the token count and estimated cost of the request and the answer.",
            skills: ["Tokens", "APIs", "Pricing"],
          },
          {
            title: "Structured data extractor",
            pt: { title: "Extrator de dados estruturados", description: "Envie notas fiscais ou currículos e receba um JSON limpo (nome, data, total, habilidades), validado com um schema." },
            description: "Upload invoices or resumes and get clean JSON back (name, date, total, skills), validated against a schema.",
            skills: ["Structured output", "Prompting", "Zod"],
          },
        ],
      },
      {
        title: "RAG",
        pt: { title: "RAG" },
        topics: [
          {
            title: "Chunking",
            pt: { title: "Chunking", description: "Divida os documentos em pedaços pequenos o bastante para buscar e grandes o bastante para manter o sentido. Tamanho e sobreposição dos chunks mudam muito a qualidade da busca." },
            description:
              "Split documents into pieces small enough to retrieve and large enough to keep meaning. Chunk size and overlap change retrieval quality a lot.",
            tags: ["Chunk size", "Overlap"],
          },
          {
            title: "Embedding models",
            pt: { title: "Modelos de embedding", description: "Escolha um modelo adequado ao seu idioma e domínio, e use o mesmo modelo para indexar os documentos e para gerar o embedding das perguntas." },
            description:
              "Choose a model for your language and domain, and use the same model to index documents and to embed queries.",
            tags: ["Multilingual"],
          },
          {
            title: "Hybrid search",
            pt: { title: "Busca híbrida", description: "Combine busca por palavra-chave (BM25) com busca vetorial. Palavras-chave acham nomes e códigos exatos que os embeddings costumam perder." },
            description:
              "Combine keyword search (BM25) with vector search. Keywords catch exact names and codes that embeddings often miss.",
            tags: ["BM25"],
          },
          {
            title: "Reranking",
            pt: { title: "Reranking", description: "Busque muitos candidatos rápido e depois reordene com um modelo mais forte, para só os melhores entrarem no prompt." },
            description:
              "Retrieve many candidates fast, then reorder them with a stronger model so only the best few go into the prompt.",
            tags: ["Cross-encoder"],
          },
          {
            title: "Vector search",
            pt: { title: "Busca vetorial", description: "Encontre os vetores mais próximos do embedding da pergunta usando similaridade de cosseno ou produto escalar, geralmente com índices aproximados como HNSW." },
            description:
              "Find the nearest vectors to the query embedding using cosine similarity or dot product, usually with approximate indexes like HNSW.",
            tags: ["Cosine similarity", "HNSW"],
          },
          {
            title: "Vector databases",
            pt: { title: "Bancos vetoriais", description: "Guardam embeddings com metadados e filtros. Postgres com pgvector costuma bastar antes de partir para um banco dedicado." },
            description:
              "Store embeddings with metadata and filters. Postgres with pgvector is often enough before reaching for a dedicated database.",
            tags: ["pgvector", "Chroma", "Pinecone"],
            resources: [doc("pgvector", "https://github.com/pgvector/pgvector")],
          },
          {
            title: "Contextual retrieval",
            pt: { title: "Contextual retrieval", description: "Adicione a cada chunk um contexto sobre o documento inteiro antes de gerar o embedding, para que ele continue compreensível sozinho." },
            description:
              "Add context about the whole document to each chunk before embedding it, so chunks are still understandable on their own.",
            resources: [doc("Anthropic — Contextual Retrieval", "https://www.anthropic.com/news/contextual-retrieval")],
          },
          {
            title: "RAG evaluation",
            pt: { title: "Avaliação de RAG", description: "Meça a busca (achamos os chunks certos?) separado da geração (a resposta usou eles corretamente?)." },
            description:
              "Measure retrieval (did we find the right chunks?) separately from generation (did the answer use them correctly?).",
            tags: ["Recall", "Faithfulness"],
            resources: [doc("Ragas", "https://docs.ragas.io")],
          },
        ],
        projects: [
          {
            title: "Chat with your documents",
            pt: { title: "Chat com seus documentos", description: "Indexe PDFs de uma pasta no pgvector e responda perguntas com citações apontando a página de onde veio cada resposta." },
            description: "Index PDFs from a folder into pgvector and answer questions with citations pointing to the page each answer came from.",
            skills: ["Chunking", "pgvector", "Citations"],
          },
          {
            title: "Company knowledge base search",
            pt: { title: "Busca na base de conhecimento da empresa", description: "Busca semântica + por palavra-chave em documentos internos, com reranking e um conjunto de 30 perguntas reais para medir a qualidade da busca." },
            description: "Semantic + keyword search over internal docs, with reranking and an eval set of 30 real questions to measure retrieval quality.",
            skills: ["Hybrid search", "Reranking", "Evals"],
          },
        ],
      },
      {
        title: "Agents",
        pt: { title: "Agentes" },
        topics: [
          {
            title: "Tool use",
            pt: { title: "Tool use", description: "Deixe o modelo chamar funções que você define: busca, banco de dados, APIs. O modelo escolhe a ferramenta e os argumentos, e o seu código executa." },
            description:
              "Let the model call functions you define: search, databases, APIs. The model chooses the tool and arguments, and your code runs it.",
            tags: ["Function calling"],
            resources: [doc("Claude Docs — Tool use", "https://docs.anthropic.com/en/docs/build-with-claude/tool-use/overview")],
          },
          {
            title: "Agent loop",
            pt: { title: "Loop do agente", description: "Chame o modelo, execute as ferramentas que ele pediu, devolva os resultados e repita até a tarefa terminar. Defina limites de passos e de custo." },
            description:
              "Call the model, run the tools it asked for, send back the results and repeat until the task is done. Set limits on steps and cost.",
          },
          {
            title: "Memory",
            pt: { title: "Memória", description: "Guarde o que importa entre mensagens e sessões: resumos, fatos salvos ou histórico recuperado, em vez da conversa inteira." },
            description:
              "Keep what matters across turns and sessions: summaries, saved facts or retrieved history, instead of the whole conversation.",
          },
          {
            title: "Planning",
            pt: { title: "Planejamento", description: "Quebre uma tarefa grande em etapas, acompanhe o progresso e ajuste o plano quando uma etapa falhar." },
            description:
              "Break a large task into steps, track progress and adjust the plan when a step fails.",
          },
          {
            title: "Workflows vs agents",
            pt: { title: "Workflows vs agentes", description: "Comece com fluxos fixos (encadear prompts, roteamento, paralelização). Use agentes autônomos só quando os passos não podem ser definidos antes." },
            description:
              "Start with fixed workflows (prompt chaining, routing, parallelization). Use autonomous agents only when the steps can't be known in advance.",
            resources: [doc("Anthropic — Building effective agents", "https://www.anthropic.com/research/building-effective-agents")],
          },
          {
            title: "MCP",
            pt: { title: "MCP", description: "Model Context Protocol: um padrão para conectar modelos a ferramentas e fontes de dados, para uma integração funcionar em vários apps." },
            description:
              "Model Context Protocol: a standard way to connect models to tools and data sources, so one integration works across many apps.",
            tags: ["Model Context Protocol"],
            resources: [doc("Model Context Protocol", "https://modelcontextprotocol.io")],
          },
          {
            title: "Multi-agent",
            pt: { title: "Multi-agentes", description: "Divida o trabalho entre agentes especializados, como um orquestrador com workers. Mais poder, mas também mais custo e debug mais difícil." },
            description:
              "Split work between specialized agents, such as an orchestrator with workers. More power, but also more cost and harder debugging.",
          },
          {
            title: "Human-in-the-loop",
            pt: { title: "Human-in-the-loop", description: "Peça confirmação antes de ações arriscadas ou irreversíveis, e deixe pessoas revisarem e corrigirem o trabalho do agente." },
            description:
              "Ask for confirmation before risky or irreversible actions, and let people review and correct the agent's work.",
          },
        ],
        projects: [
          {
            title: "Research agent",
            pt: { title: "Agente de pesquisa", description: "Um agente que pesquisa na web, lê páginas e escreve um relatório curto com fontes, com limite de passos e de custo." },
            description: "An agent that searches the web, reads pages and writes a short report with sources, with limits on steps and cost.",
            skills: ["Tool use", "Agent loop"],
          },
          {
            title: "Your own MCP server",
            pt: { title: "Seu próprio servidor MCP", description: "Exponha um banco de dados ou uma API interna como servidor MCP e use pelo Claude para responder perguntas sobre os seus dados." },
            description: "Expose a database or an internal API as an MCP server and use it from Claude to answer questions about your data.",
            skills: ["MCP", "TypeScript"],
          },
        ],
      },
      {
        title: "Evals",
        pt: { title: "Evals" },
        topics: [
          {
            title: "Eval datasets",
            pt: { title: "Datasets de avaliação", description: "Um conjunto de entradas reais com saídas esperadas ou critérios. Sem isso você não sabe se uma mudança melhorou ou piorou o resultado." },
            description:
              "A set of real inputs with expected outputs or criteria. Without it you can't tell whether a change made things better or worse.",
            resources: [doc("Hamel Husain — Your AI product needs evals", "https://hamel.dev/blog/posts/evals/")],
          },
          {
            title: "LLM-as-a-judge",
            pt: { title: "LLM-as-a-judge", description: "Use um modelo para dar nota às respostas com base numa rubrica. Confira se o juiz concorda com avaliadores humanos antes de confiar nele." },
            description:
              "Use a model to grade answers against a rubric. Check that the judge agrees with human graders before trusting it.",
          },
          {
            title: "Error analysis",
            pt: { title: "Análise de erros", description: "Leia saídas reais, agrupe as falhas por tipo e corrija primeiro as mais comuns." },
            description:
              "Read real outputs, group the failures by type and fix the most common ones first.",
          },
          {
            title: "Metrics",
            pt: { title: "Métricas", description: "Acompanhe qualidade junto com latência e custo por requisição. Um ganho pequeno de qualidade pode não valer o dobro do custo." },
            description:
              "Track quality together with latency and cost per request. A small quality gain may not be worth twice the cost.",
            tags: ["Accuracy", "Latency", "Cost"],
          },
          {
            title: "Guardrails",
            pt: { title: "Guardrails", description: "Valide entradas e saídas: bloqueie conteúdo inseguro, confira formatos e mantenha o modelo dentro do escopo do produto." },
            description:
              "Validate inputs and outputs: block unsafe content, check formats and keep the model inside the scope of the product.",
          },
          {
            title: "Prompt injection",
            pt: { title: "Prompt injection", description: "Textos de usuários, documentos ou páginas web podem tentar sobrescrever suas instruções. Trate conteúdo externo como dado e limite o que as ferramentas podem fazer." },
            description:
              "Text from users, documents or web pages can try to override your instructions. Treat external content as data and limit what tools can do.",
            tags: ["Security"],
          },
        ],
        projects: [
          {
            title: "Eval harness for a prompt",
            pt: { title: "Sistema de avaliação de um prompt", description: "Monte um dataset com 50 casos, rode duas versões de um prompt e compare precisão, latência e custo num relatório." },
            description: "Build a dataset of 50 cases, run two versions of a prompt against it and compare accuracy, latency and cost in a report.",
            skills: ["Datasets", "LLM-as-a-judge", "Metrics"],
          },
        ],
      },
      {
        title: "Production",
        pt: { title: "Produção" },
        topics: [
          {
            title: "Streaming",
            pt: { title: "Streaming", description: "Mostre a resposta enquanto ela é gerada. O tempo total é o mesmo, mas o app parece bem mais rápido." },
            description:
              "Show the answer as it is generated. The total time is the same, but the app feels much faster.",
          },
          {
            title: "Caching",
            pt: { title: "Cache", description: "Faça cache de prefixos de prompt repetidos e de requisições idênticas para reduzir custo e latência." },
            description:
              "Cache repeated prompt prefixes and identical requests to cut cost and latency.",
            tags: ["Prompt caching"],
          },
          {
            title: "Rate limits and retries",
            pt: { title: "Rate limits e retries", description: "Trate erros 429 e 5xx com novas tentativas e backoff exponencial, e defina timeout em toda chamada." },
            description:
              "Handle 429 and 5xx errors with retries and exponential backoff, and set timeouts on every call.",
          },
          {
            title: "Model routing",
            pt: { title: "Roteamento de modelos", description: "Mande tarefas simples para modelos pequenos e baratos, e as difíceis para o modelo mais capaz." },
            description:
              "Send simple tasks to small, cheap models and hard ones to the most capable model.",
          },
          {
            title: "Observability",
            pt: { title: "Observabilidade", description: "Registre prompts, respostas, chamadas de ferramentas, tokens e latência para depurar e melhorar com dados reais." },
            description:
              "Log prompts, responses, tool calls, tokens and latency so you can debug and improve with real data.",
            tags: ["Tracing"],
            resources: [doc("Langfuse", "https://langfuse.com/docs")],
          },
          {
            title: "Deploy",
            pt: { title: "Deploy", description: "Publique apps de IA como qualquer outro serviço: APIs, jobs em segundo plano, variáveis de ambiente para as chaves e CI/CD." },
            description:
              "Ship AI apps like any other service: APIs, background jobs, environment variables for keys and CI/CD.",
            tags: ["Vercel", "Docker", "CI/CD"],
            resources: [doc("AI SDK (Vercel)", "https://ai-sdk.dev")],
          },
          {
            title: "Cost control",
            pt: { title: "Controle de custos", description: "Defina orçamentos e alertas, enxugue os prompts e meça o custo por funcionalidade e por usuário." },
            description:
              "Set budgets and alerts, trim prompts and measure cost per feature and per user.",
          },
          {
            title: "Privacy and data",
            pt: { title: "Privacidade e dados", description: "Saiba quais dados saem do seu sistema, remova informações sensíveis quando possível e siga as políticas da empresa." },
            description:
              "Know what data leaves your system, remove sensitive information when possible and follow company policies.",
          },
        ],
        projects: [
          {
            title: "Production-ready AI API",
            pt: { title: "API de IA pronta para produção", description: "Coloque uma funcionalidade de LLM numa API com streaming, retries, prompt caching, logs e tracing, e publique com CI/CD." },
            description: "Wrap an LLM feature in an API with streaming, retries, prompt caching, logging and tracing, then deploy it with CI/CD.",
            skills: ["Streaming", "Observability", "Deploy"],
          },
        ],
      },
      {
        title: "Forward Deployed",
        pt: { title: "Forward Deployed" },
        topics: [
          {
            title: "Discovery",
            pt: { title: "Discovery", description: "Sente com as pessoas que fazem o trabalho, mapeie o processo e descubra onde a IA realmente economiza tempo." },
            description:
              "Sit with the people who do the work, map the process and find where AI actually saves time.",
          },
          {
            title: "Scoping",
            pt: { title: "Escopo", description: "Escolha casos de uso com valor claro, dados disponíveis e uma forma de medir o sucesso." },
            description:
              "Pick use cases with clear value, available data and a way to measure success.",
          },
          {
            title: "Rapid prototyping",
            pt: { title: "Prototipação rápida", description: "Construa uma versão funcional em dias, coloque na mão de usuários reais e evolua com o feedback deles." },
            description:
              "Build a working version in days, put it in front of real users and iterate on their feedback.",
          },
          {
            title: "Integration",
            pt: { title: "Integração", description: "Conecte a solução aos sistemas que a empresa já usa: ERPs, bancos de dados, ferramentas internas e fluxos de trabalho." },
            description:
              "Connect the solution to the systems the company already uses: ERPs, databases, internal tools and workflows.",
            tags: ["APIs", "SAP", "Power Platform"],
          },
          {
            title: "Measuring impact",
            pt: { title: "Medindo impacto", description: "Mostre resultados em termos de negócio: horas economizadas, menos erros, decisões mais rápidas." },
            description:
              "Show results in business terms: hours saved, errors reduced, faster decisions.",
          },
          {
            title: "Adoption",
            pt: { title: "Adoção", description: "Treine os usuários, documente a solução e dê suporte até o novo jeito de trabalhar pegar." },
            description:
              "Train users, document the solution and support them until the new way of working sticks.",
          },
        ],
        projects: [
          {
            title: "Automate a real process",
            pt: { title: "Automatize um processo real", description: "Escolha uma tarefa manual do trabalho ou da faculdade, mapeie com quem faz, entregue um protótipo com IA em uma semana e meça as horas economizadas." },
            description: "Pick a manual task at work or school, map it with the people who do it, ship an AI prototype in a week and measure the hours saved.",
            skills: ["Discovery", "Prototyping", "Impact"],
          },
        ],
      },
    ],
  },
];

export function getRoadmap(slug: string): Roadmap | undefined {
  return ROADMAPS.find((r) => r.slug === slug);
}
