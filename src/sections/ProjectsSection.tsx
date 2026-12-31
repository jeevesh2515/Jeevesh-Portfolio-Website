import { useState, useEffect, useRef } from 'react';
import { useReveal } from '@/hooks/useReveal';
import { ExternalLink, Github, Star, Terminal, Users, Sparkles, Play, CheckCircle2, Volume2 } from 'lucide-react';

interface ProjectStat {
  label: string;
  value: string;
}

interface PipelineStep {
  name: string;
  detail: string;
  code: string;
  latency: string;
}

interface Project {
  id?: string;
  name: string;
  tagline: string;
  taglineColor: string;
  description: string;
  problem: string;
  approach: string;
  result: string;
  techStack: string[];
  stats: ProjectStat[];
  link: string;
  demo?: string;
  dateRange: string;
  status?: 'PRE-PILOT' | 'PROTOTYPE' | 'SHIPPED';
  featured?: boolean;
  community?: boolean;
  language: string;
  steps: PipelineStep[];
}

const PROJECTS: Project[] = [
  {
    id: 'voxflow',
    name: 'VoxFlow Voice Agent',
    tagline: 'Voice AI for logistics teams',
    taglineColor: 'text-secondary-container',
    description: 'A caller asks where an order is. VoxFlow verifies their identity, checks which records they can access and reads back only what the order system returns.',
    problem: 'A voice agent can expose another customer’s order or invent a delivery date when a lookup fails.',
    approach: 'I connected Amazon Connect and Lex to a FastAPI service. It verifies signed requests, limits tools by caller identity and checks spoken facts against tool results.',
    result: 'The public simulator passed 21 synthetic scenarios and 19 contract tests. These checks cover tool permissions and response behaviour. Live call quality needs separate testing.',
    techStack: [
      'Python 3.12',
      'FastAPI',
      'Amazon Connect',
      'Lex V2',
      'Groq Llama 3.3',
      'Amazon Polly',
      'WebSockets',
      'PostgreSQL',
      'Terraform',
      'Next.js 14',
    ],
    stats: [
      { label: 'CONTRACT TESTS', value: '19 passed' },
      { label: 'SYNTHETIC CALLS', value: '21 passed' },
      { label: 'ACCESS', value: 'Caller-scoped' },
    ],
    link: 'https://github.com/jeevesh2515/voxflow-voice-agent-case-study',
    demo: 'https://www.voxflow.cc/',
    dateRange: 'JUL — DEC 2026',
    status: 'PRE-PILOT',
    featured: true,
    language: 'Python',
    steps: [
      {
        name: 'Telephony Bridge',
        detail: 'Amazon Connect + Lex V2 eu-west-2 bridge',
        latency: 'Bridge',
        code: `# 1. Telephony Bridge & VAD
event = parse_connect_contact_flow(raw_event)
caller_session = verify_caller_did(event.caller_number)`,
      },
      {
        name: 'Auth & Routing',
        detail: 'HMAC-SHA256 Lambda & PBKDF2 PIN',
        latency: 'Enforced',
        code: `# 2. Identity & Tenant Isolation
verify_hmac_signature(request.headers, secret=TENANT_SECRET)
assert caller.authenticate_pin(hash_type="PBKDF2_310k")`,
      },
      {
        name: 'AgentRunner',
        detail: 'Groq Llama 3.3 70B tool calling',
        latency: 'Tool calls',
        code: `# 3. AgentRunner Tool Dispatch
turn = await runner.dispatch_tool(intent, scoped_tools=caller.tools)
grounding_guard.verify_no_hallucinated_facts(turn)`,
      },
      {
        name: 'Grounded Audio',
        detail: 'Polly 16kHz PCM stream synthesis',
        latency: 'Streamed',
        code: `# 4. Zero-Invention Spoken Audio
if turn.has_zero_records:
    return synthesize("I found no record for that order.")
stream_pcm_to_telephony(turn.audio_stream)`,
      },
    ],
  },
  {
    id: 'clinical-rag',
    name: 'Clinical Evidence RAG Agent',
    tagline: 'Clinical RAG with traceable citations',
    taglineColor: 'text-primary',
    description: 'An educational prototype for hypertension questions. LangGraph routes requests to calculators, guideline retrieval or a refusal before generating an answer.',
    problem: 'A plausible answer can cite an irrelevant guideline or get a calculation wrong.',
    approach: 'I combined keyword and vector search, reranked the evidence and checked citations. Deterministic functions handle arithmetic.',
    result: 'The repository includes 55 evaluation questions across six datasets and 252 automated tests. The prototype has no clinical validation.',
    techStack: [
      'Python 3.12',
      'FastAPI',
      'LangGraph',
      'Cohere Embed v4',
      'BM25',
      'Model Context Protocol (MCP)',
      'LangSmith',
      'Ragas',
      'React 18',
      'TypeScript',
    ],
    stats: [
      { label: 'GOLDEN CASES', value: '55' },
      { label: 'TESTS', value: '252' },
      { label: 'OKF CONCEPTS', value: '27' },
    ],
    link: 'https://github.com/jeevesh2515/clinical-rag-agent',
    demo: 'https://clinical-workflows.vercel.app',
    dateRange: 'JUN — DEC 2026',
    status: 'PROTOTYPE',
    featured: true,
    language: 'Python',
    steps: [
      {
        name: 'Safety Routing',
        detail: 'Pre-retrieval emergency gate',
        latency: 'Rules',
        code: `# 1. Emergency Safety Filter (Pre-LLM)
if state["risk_tier"] == SafetyTier.EMERGENCY:
    return "immediate_triage_refusal_escalation"`,
      },
      {
        name: 'OKF Retrieval',
        detail: 'Dense + BM25 sparse hybrid search',
        latency: 'Hybrid',
        code: `# 2. Hybrid Cohere + BM25 Retrieval
docs = await hybrid_retriever.search(query)
reranked = cohere.rerank(docs, top_k=3)`,
      },
      {
        name: 'Deterministic Calc',
        detail: 'eGFR, MAP, and BMI calculators',
        latency: 'Deterministic',
        code: `# 3. Deterministic Clinical Calculators
result = calculator.run(validated_inputs)`,
      },
      {
        name: 'Golden-Case Evaluation',
        detail: '55-case golden evaluation set',
        latency: 'Classifier',
        code: `# 4. Classifier-only evaluation
results = [classify(q) for q in dataset]`,
      },
    ],
  },
  {
    id: 'finsentinel',
    name: 'FinSentinel AML Engine',
    tagline: 'Fine-tuning a model for anti-money laundering reviews',
    taglineColor: 'text-neon-green',
    description: 'FinSentinel assembles transaction evidence for a human reviewer. I fine-tuned Ministral 3 3B with QLoRA to draft cited case summaries and abstain when evidence is missing.',
    problem: 'A fluent summary can introduce a figure that never appeared in the case file.',
    approach: 'I attached evidence IDs to each sentence and added a validator that rejects invented references and unsupported figures. The same validator filtered the training data.',
    result: 'The base model passed 3 of 280 synthetic cases and the tuned model passed 279. This measures adherence to the rules. Writing quality and real-world fraud detection remain untested.',
    techStack: [
      'Python 3.12',
      'FastAPI',
      'LangGraph',
      'PostgreSQL 16 (RLS)',
      'Pytest',
      'Playwright',
      'Next.js 15',
      'TypeScript',
      'Tailwind CSS',
    ],
    stats: [
      { label: 'SYNTHETIC CHECKS', value: '279/280' },
      { label: 'FINE-TUNING', value: 'QLoRA' },
      { label: 'TENANT SECURITY', value: 'PG16 RLS' },
    ],
    link: 'https://github.com/jeevesh2515/finsentinel-case-study',
    demo: 'https://finsentinel-chi.vercel.app/',
    dateRange: 'OCT — DEC 2026',
    status: 'PROTOTYPE',
    featured: true,
    language: 'Python',
    steps: [
      {
        name: 'Tenant Ingestion',
        detail: 'PostgreSQL 16 row-level security',
        latency: '<8ms',
        code: `# 1. PostgreSQL 16 Row-Level Security
SET LOCAL app.current_tenant_id = :tenant_id;
SELECT * FROM transactions WHERE account_id = :acc;`,
      },
      {
        name: '5-Node LangGraph',
        detail: 'Stateful DAG evidence assembly',
        latency: '18ms',
        code: `# 2. LangGraph 5-Node Workflow
workflow = StateGraph(AMLInvestigationState)
workflow.add_node("gather_evidence", gather_evidence_node)
workflow.add_node("pattern_match", smurfing_detector_node)`,
      },
      {
        name: 'Cited Draft',
        detail: 'QLoRA fine-tuned Ministral 3 3B',
        latency: 'Validated',
        code: `# 3. Check the draft against the evidence
draft = model.generate(case_pack)
if not validator.accepts(draft, case_pack):
    return abstain()`,
      },
      {
        name: 'Human Sign-Off',
        detail: 'Cryptographic hash audit verification',
        latency: 'Enforced',
        code: `# 4. Human-in-the-Loop Sign-Off Gate
verify_sha256_audit_manifest(case_pack.evidence_hashes)
assert reviewer.role == "COMPLIANCE_OFFICER"
case.close(signed_by=reviewer.id)`,
      },
    ],
  },
  {
    name: 'World War B: Bugfront',
    tagline: 'Style-Ranked 3D Browser FPS Built with Three.js & Rapier WASM',
    taglineColor: 'text-amber-float',
    description:
      'High-octane 3D browser FPS featuring a custom Three.js PBR rendering pipeline paired with Rapier3D WASM physics, procedural M4 viewmodels, wet-surface shaders, 8 escalating waves, and Supabase Realtime 1v1 duel room.',
    problem:
      'Browser-based 3D games frequently suffer from 100MB+ asset bloat, browser garbage collection stutters, and lack multiplayer state synchronization.',
    approach:
      'Engineered a sub-22MB asset streaming pipeline, custom Three.js PBR materials, Rapier3D compiled to WebAssembly for deterministic physics, 7 DMC-style combat style ranks (D → FRONTBREAKER), and Supabase RLS profiles + Realtime 1v1 duel room.',
    result:
      'Stable 60 FPS in browser with instant load, 8 escalating waves ending in The Warden boss, 8 stackable augment perks, and live real-time bot-race multiplayer.',
    techStack: [
      'TypeScript',
      'Three.js',
      'Rapier3D (WASM)',
      'Supabase Realtime',
      'WebGL',
      'Tailwind CSS',
      'Vite',
    ],
    stats: [
      { label: 'TOTAL ASSET SIZE', value: '<22MB' },
      { label: 'BROWSER FPS', value: '60 FPS' },
      { label: 'PHYSICS ENGINE', value: 'Rapier WASM' },
    ],
    link: 'https://github.com/jeevesh2515/WWB',
    demo: 'https://jeevesh2515.github.io/WWB/',
    dateRange: 'AUG — OCT 2026',
    status: 'SHIPPED',
    featured: true,
    language: 'TypeScript',
    steps: [
      {
        name: 'Rapier WASM',
        detail: 'Sub-millisecond rigid body physics',
        latency: '<1ms',
        code: `// 1. Rapier3D WebAssembly Physics
const world = new RAPIER.World({ x: 0.0, y: -9.81, z: 0.0 });
const body = world.createRigidBody(bodyDesc);`,
      },
      {
        name: 'PBR Shaders',
        detail: 'Procedural M4 gun viewmodel & wet surface',
        latency: '60 FPS',
        code: `// 2. Custom Wet-Surface & Viewmodel Shader
material.onBeforeCompile = (shader) => {
  shader.uniforms.uRoughnessPBR = { value: 0.22 };
};`,
      },
      {
        name: 'Style Scoring',
        detail: '7 DMC-style ranks (D to FRONTBREAKER)',
        latency: 'Real-time',
        code: `// 3. Combat Style Decaying Engine
styleRankSystem.registerHit({ hitType: 'CRIT_HEADSHOT', combo: 8 });
assert(styleRankSystem.getCurrentRank() === 'FRONTBREAKER');`,
      },
      {
        name: 'Supabase Realtime',
        detail: '1v1 duel room & RLS match persistence',
        latency: '<30ms',
        code: `// 4. Multiplayer Realtime Channel
const channel = supabase.channel('duel-room-101')
  .on('broadcast', { event: 'state' }, ({ payload }) => syncOpponent(payload))
  .subscribe();`,
      },
    ],
  },
  {
    name: 'Pre-Push-Verify',
    tagline: 'The Autonomous Security & Anti-Slop Firewall for AI Coding Agents',
    taglineColor: 'text-error',
    description:
      'Zero-telemetry local guardrail that halts secret leaks, enforces Ponytail code pruning (delete, stdlib, native, yagni, shrink), and blocks pushes on failed tests before code reaches GitHub.',
    problem:
      'Autonomous AI pair programmers generate code bloat, hallucinated abstractions, and risk leaking API credentials or pushing untested diffs to production.',
    approach:
      'Engineered a lightweight pre-push Git hook scanner using 30+ regex rules and Shannon entropy to halt secret leaks, paired with 5 Ponytail anti-overengineering pruning rules and fail-closed test gates.',
    result:
      'Blocks a push when a secret pattern matches or tests fail, and flags redundant code for pruning.',
    techStack: [
      'Python 3.11+',
      'Git Hooks',
      'Shannon Entropy',
      'Regex Scanner',
      'Typer',
      'Pytest',
      'Bash',
    ],
    stats: [
      { label: 'SECRET DETECTION', value: '30+ Rules' },
      { label: 'SCAN LATENCY', value: '<100ms' },
      { label: 'GATE INTEGRITY', value: 'Fail-Closed' },
    ],
    link: 'https://github.com/jeevesh2515/pre-push-verify',
    dateRange: 'OCT 2026',
    status: 'SHIPPED',
    language: 'Python',
    steps: [
      {
        name: 'Diff Scanner',
        detail: 'High-entropy token & secret scan',
        latency: '<20ms',
        code: `# 1. Shannon Entropy & Credential Scanner
entropy = calculate_shannon_entropy(token)
if entropy > 4.5 and match_secret_rules(token):
    halt_push("Potential API credential detected")`,
      },
      {
        name: 'Ponytail Pruner',
        detail: '5 anti-bloat pruning actions',
        latency: '<15ms',
        code: `# 2. Ponytail Anti-Overengineering Audit
report = audit_pruning_rules(diff, rules=["delete", "stdlib", "native", "yagni", "shrink"])
assert report.is_lean`,
      },
      {
        name: 'Test Gate',
        detail: 'Pytest & Vitest auto-runner',
        latency: 'Pass',
        code: `# 3. Fail-Closed Test Verification
result = run_local_test_suite()
if result.exit_code != 0:
    sys.exit(1) # Halt push on failed test`,
      },
      {
        name: 'Push Signed',
        detail: 'Clean verification before remote push',
        latency: 'Pass',
        code: `# 4. Git Push Approved
logger.info("Verification passed: diff is lean and secure. Push permitted.")
sys.exit(0)`,
      },
    ],
  },
  {
    name: 'ExpertIQ Copilot',
    tagline: 'Enterprise-Grade Expert Discovery & Research Intelligence',
    taglineColor: 'text-cyber-purple',
    description:
      '6-node LangGraph hybrid-retrieval platform (Query Analyzer → Vector Searcher → Graph Expander → Reranker → Grounded Summarizer) over ChromaDB and NetworkX, fronted by a Next.js 16 client with a 3D force-directed D3 knowledge graph and 1-command Docker deployment.',
    problem:
      'Naive single-vector RAG misses multi-hop expert connections, hallucinates on constrained queries ("Fintech, 15+ yrs, available"), and lacks the observability needed for production enterprise use.',
    approach:
      'Parent-child semantic chunking + Hypothetical Document Embeddings (HyDE) + self-querying metadata filters → vector + multi-hop graph retrieval → LLM-scored reranking → grounded summarization. Wrapped in FastAPI, SQLAlchemy 2.0 with auto-migrations, Redis caching, LangSmith tracing, and 3 automated evaluators.',
    result:
      'A 47-test-covered, containerized system with a 3D expert graph UI. Demonstrates end-to-end LLM engineering: retrieval quality (HyDE + reranker), constraint precision, hallucination guards, and observability.',
    techStack: [
      'Next.js 16',
      'React 19',
      'FastAPI',
      'LangGraph',
      'ChromaDB',
      'NetworkX',
      'Redis',
      'Docker Compose',
    ],
    stats: [
      { label: 'AGENT NODES', value: '6 Nodes' },
      { label: 'AUTOMATED TESTS', value: '47' },
      { label: 'GRAPH UI', value: '3D D3.js' },
    ],
    link: 'https://github.com/jeevesh2515/expertiq-copilot',
    dateRange: 'APR — JUN 2026',
    status: 'SHIPPED',
    featured: true,
    language: 'Python',
    steps: [
      {
        name: 'Query Analyzer',
        detail: 'Constraint & HyDE expansion',
        latency: '35ms',
        code: `# 1. Query Analyzer & HyDE
state["hyde_doc"] = await generate_hyde(query)`,
      },
      {
        name: 'Hybrid Search',
        detail: 'ChromaDB vector retrieval',
        latency: '28ms',
        code: `# 2. Vector Searcher
hits = chroma.similarity_search(state["hyde_doc"])`,
      },
      {
        name: 'Graph Expander',
        detail: 'Multi-hop NetworkX traversal',
        latency: '18ms',
        code: `# 3. NetworkX Graph Expander
experts = expand_expert_network(hits, radius=2)`,
      },
      {
        name: '3D D3 Graph',
        detail: 'Interactive WebGL visualization',
        latency: '60 FPS',
        code: `# 4. Grounded Summarizer & D3 Render
return d3_force_layout.render(experts)`,
      },
    ],
  },
  {
    name: 'Cortex',
    tagline: 'Local-First Graph-RAG & Second Brain MCP for Obsidian Vaults',
    taglineColor: 'text-primary-container',
    description:
      'Privacy-first knowledge management system integrating local LanceDB vector search with NetworkX Wikilink graph traversal. Exposes a Model Context Protocol (MCP) server for Claude Desktop and local Ollama inference.',
    problem:
      'Note-taking tools like Obsidian store rich personal knowledge in Markdown files, but standard LLM tools require transmitting sensitive personal notes to third-party cloud APIs.',
    approach:
      'Architected local-first vector indexing via LanceDB combined with dynamic NetworkX graph expansion of [[Wikilinks]] and frontmatter metadata. Implemented native Model Context Protocol (MCP) server tools allowing Claude Desktop and local Ollama instances to query notes semantically and topologically.',
    result:
      'Indexing and retrieval run locally. With Ollama, notes stay on the machine; with Claude Desktop, retrieved passages are sent to Claude.',
    techStack: [
      'Python 3.11+',
      'LanceDB',
      'NetworkX',
      'Ollama',
      'Model Context Protocol (MCP)',
      'FastAPI',
      'Obsidian API',
    ],
    stats: [
      { label: 'INDEXING', value: 'Local' },
      { label: 'LOCAL MODEL', value: 'Ollama' },
      { label: 'SERVER SPEC', value: 'MCP Native' },
    ],
    link: 'https://github.com/jeevesh2515/cortex',
    dateRange: 'MAY — JUN 2026',
    status: 'SHIPPED',
    language: 'Python',
    steps: [
      {
        name: 'Vault Parser',
        detail: 'Markdown AST & Wikilink extraction',
        latency: '15ms',
        code: `# 1. Obsidian Vault AST Parser
vault_graph = nx.DiGraph()
for note in vault.iter_markdown():
    vault_graph.add_edges_from(note.wikilinks)`,
      },
      {
        name: 'LanceDB Index',
        detail: 'Zero-cloud local vector search',
        latency: '22ms',
        code: `# 2. Local LanceDB Dense Query
hits = table.search(query).limit(5).to_arrow()`,
      },
      {
        name: 'Graph Traversal',
        detail: 'NetworkX multi-hop expansion',
        latency: '8ms',
        code: `# 3. NetworkX Multi-Hop Subgraph
subgraph = nx.ego_graph(vault_graph, hits[0].id, radius=2)`,
      },
      {
        name: 'MCP Server',
        detail: 'Model Context Protocol tool dispatch',
        latency: '0ms Egress',
        code: `# 4. MCP Native Protocol Tool
@mcp.tool()
async def query_vault(q: str):
    return ollama.generate("llama3:8b", context)`,
      },
    ],
  },
  {
    name: 'README Guardian',
    tagline: 'Zero-Dependency CLI & Pre-Commit Linter for Technical Documentation',
    taglineColor: 'text-neon-green',
    description:
      'Developer tool that parses README markdown files into an AST to validate badge schemas, installation blocks, license clarity, and test coverage before committing. Available on PyPI and npm with GitHub Actions CI integration.',
    problem:
      'Open-source documentation quickly decays with broken badges, missing installation steps, outdated license references, and missing architecture diagrams.',
    approach:
      'Built a zero-external-dependency Markdown AST parser in Python with Typer & Rich CLI interfaces, validating required documentation blocks, license badges, quickstarts, and schema rules via pre-commit hooks and GitHub Actions.',
    result:
      '15/15 unit & integration tests passing (100%), sub-10ms execution time, zero external runtime dependencies, full Ruff linter compliance, and automated pre-commit integration.',
    techStack: [
      'Python 3.11+',
      'Typer',
      'Rich',
      'Pytest',
      'GitHub Actions CI',
      'Pre-commit',
    ],
    stats: [
      { label: 'TESTS PASSING', value: '15/15 (100%)' },
      { label: 'EXTERNAL DEPS', value: '0' },
      { label: 'PACKAGE DIST', value: 'PyPI / npm' },
    ],
    link: 'https://github.com/jeevesh2515/readme-guardian',
    dateRange: 'MAY 2026',
    status: 'SHIPPED',
    language: 'Python',
    steps: [
      {
        name: 'AST Parsing',
        detail: 'Zero-dependency markdown lexer',
        latency: '3ms',
        code: `# 1. Zero-Dependency Markdown AST
ast = MarkdownASTParser.parse(readme_content)`,
      },
      {
        name: 'Badge Audit',
        detail: 'CI status & license badge schema',
        latency: '<1ms',
        code: `# 2. Badge & Metadata Schema Lint
report.assert_badge_schema(ast.badges)`,
      },
      {
        name: 'Section Check',
        detail: 'Installation & Architecture verification',
        latency: '<1ms',
        code: `# 3. Required Section Validation
report.assert_section_exists(ast, "Installation")`,
      },
      {
        name: 'Pre-Commit Gate',
        detail: 'Atomic Git hook execution',
        latency: '100% Pass',
        code: `# 4. Pre-Commit Interceptor
exit_code = 0 if report.is_clean else 1
sys.exit(exit_code)`,
      },
    ],
  },
  {
    name: 'Shorty',
    tagline: 'Autonomous AI YouTube Shorts Generator & Video Automation Engine',
    taglineColor: 'text-error',
    description:
      'Automated pipeline that ingests prompts or articles, writes viral retention-optimized scripts via Groq, generates AI voiceovers, synchronizes word-level subtitles, and stitches final MP4 videos with FFmpeg in a containerized environment.',
    problem:
      'Producing high-retention short-form video content requires hours of manual scriptwriting, voice recording, subtitle alignment, asset gathering, and video editing.',
    approach:
      'Engineered an end-to-end automation engine combining Groq Llama 3 for viral script generation, Edge TTS for natural speech synthesis, Whisper-aligned word-level SRT timestamps, and dynamic FFmpeg compositing with audio ducking and motion effects.',
    result:
      '1-click end-to-end generation from prompt to 1080x1920 60FPS MP4 video under 45 seconds, packaged in a single Docker container with web UI and REST API.',
    techStack: [
      'TypeScript',
      'Next.js',
      'FastAPI',
      'FFmpeg',
      'Groq',
      'Edge TTS',
      'Docker',
    ],
    stats: [
      { label: 'PIPELINE RUN', value: '1-Click' },
      { label: 'OUTPUT RESOLUTION', value: '1080x1920 60FPS' },
      { label: 'DEPLOYMENT', value: 'Dockerized' },
    ],
    link: 'https://github.com/jeevesh2515/shorty',
    demo: 'https://shorty-alpha-three.vercel.app',
    dateRange: 'MAR — APR 2026',
    status: 'SHIPPED',
    language: 'TypeScript',
    steps: [
      {
        name: 'Script Writer',
        detail: 'Groq viral retention generation',
        latency: '450ms',
        code: `// 1. Viral Script Generation
const script = await groq.createScript(prompt);`,
      },
      {
        name: 'Voiceover Synthesis',
        detail: 'Edge TTS natural audio',
        latency: '1.2s',
        code: `// 2. Speech Synthesis
const audio = await edgeTTS.synthesize(script);`,
      },
      {
        name: 'SRT Subtitles',
        detail: 'Whisper word-level alignment',
        latency: '800ms',
        code: `// 3. Subtitle Alignment
const srt = await alignTimestamps(audio);`,
      },
      {
        name: 'FFmpeg Render',
        detail: '1080x1920 60FPS composition',
        latency: '18s',
        code: `// 4. FFmpeg Video Compositing
return await ffmpeg.render({ audio, srt, fps: 60 });`,
      },
    ],
  },
  {
    name: 'AI Engineering Roadmap',
    tagline: 'Interactive Full-Stack Curriculum for Modern AI & Agent Systems',
    taglineColor: 'text-neon-green',
    description:
      'Comprehensive interactive roadmap covering 8 progressive stages of AI engineering: LLM fundamentals, Prompt Engineering, RAG & Vector Databases, Stateful LangGraph Agents, Evaluation/Guardrails, and Production Deployment.',
    problem:
      'Quality AI engineering learning is fragmented across disjointed blogs, papers, and courses with no clear end-to-end progression from basic prompts to production agent architectures.',
    approach:
      'Curated a comprehensive 8-stage interactive roadmap featuring 2,500+ vetted resources, interactive stage completion tracking, topic filtering, and architecture diagrams built with React 19 and Framer Motion.',
    result:
      '2,500+ curated resources across 8 structured milestones with interactive progress tracking, shipped as an MIT-licensed open-source learning platform on Vercel.',
    techStack: [
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'Vercel',
    ],
    stats: [
      { label: 'CURATED RESOURCES', value: '2,500+' },
      { label: 'LEARNING TRACK', value: '8-Stage' },
      { label: 'INTERACTIVE UI', value: 'React 19' },
    ],
    link: 'https://github.com/jeevesh2515/AI-Engineering-roadmap',
    dateRange: 'FEB — MAY 2026',
    status: 'SHIPPED',
    community: true,
    language: 'TypeScript',
    steps: [
      {
        name: 'Stage 1-2',
        detail: 'LLM Foundations & Tool Calling',
        latency: '8 Stages',
        code: `// Stage 1 & 2: Fundamentals
{ stage: 1, topic: "Tokenization & Embeddings" },
{ stage: 2, topic: "Structured Tool Calling" }`,
      },
      {
        name: 'Stage 3-4',
        detail: 'RAG & Stateful LangGraph Agents',
        latency: 'Production',
        code: `// Stage 3 & 4: Retrieval & Workflows
{ stage: 3, topic: "Hybrid Dense/Sparse Vector RAG" },
{ stage: 4, topic: "LangGraph Multi-Agent Meshes" }`,
      },
      {
        name: 'Stage 5-6',
        detail: 'Evals & Low-Latency Voice AI',
        latency: 'Real-Time',
        code: `// Stage 5 & 6: Reliability & Voice
{ stage: 5, topic: "Ragas & LangSmith Observability" },
{ stage: 6, topic: "PCM WebSockets & Silero VAD" }`,
      },
      {
        name: 'Stage 7-8',
        detail: 'Deployment & Edge Inference',
        latency: 'Zero Cost',
        code: `// Stage 7 & 8: Production Deployment
{ stage: 7, topic: "Docker & Kubernetes CI/CD" },
{ stage: 8, topic: "Edge Ollama & MCP Servers" }`,
      },
    ],
  },
];

// Mini VoxFlow PCM Audio Waveform Component
function MiniVoiceWaveform() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      const cy = h / 2;

      ctx.clearRect(0, 0, w, h);
      t += 0.05;

      ctx.strokeStyle = '#00e5ff';
      ctx.lineWidth = 1.5;
      ctx.beginPath();

      for (let x = 0; x < w; x += 2) {
        const y = cy + Math.sin(x * 0.08 + t * 4) * Math.cos(x * 0.03 + t * 2) * (h * 0.35);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="flex items-center gap-2 px-2 py-1 bg-black/60 rounded border border-neon-cyan/30 mt-2">
      <Volume2 size={12} className="text-secondary-container animate-pulse shrink-0" />
      <span className="font-terminal text-[9px] text-secondary-container">16kHz PCM AUDIO STREAM</span>
      <canvas ref={canvasRef} width={90} height={16} className="ml-auto" />
    </div>
  );
}

export default function ProjectsSection() {
  const sectionRef = useReveal<HTMLElement>();
  const [activeSteps, setActiveSteps] = useState<Record<string, number>>({});

  const handleStepChange = (projectName: string, stepIdx: number) => {
    setActiveSteps((prev) => ({ ...prev, [projectName]: stepIdx }));
  };

  return (
    <section ref={sectionRef} id="projects" className="relative py-section-gap">
      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
        {/* Section Label */}
        <div className="flex items-center justify-end gap-4 mb-12 reveal-up">
          <span className="font-terminal text-label-mono text-on-surface-variant tracking-widest uppercase">// 04 — PROJECTS</span>
          <div className="w-12 h-px bg-glass-border" />
          <div className="w-2 h-2 rounded-full bg-cyber-purple led-indicator" />
        </div>

        <div className="text-center mb-4 reveal-up" style={{ transitionDelay: '0.1s' }}>
          <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-purple via-primary-container to-neon-green">SELECTED PROJECTS</span>
          </h2>
          <p className="font-body text-body-md text-on-surface-variant mt-3 max-w-2xl mx-auto">
            AI systems, voice agents, Graph-RAG architectures, and open-source developer tooling.{' '}
            <a
              href="https://github.com/jeevesh2515?tab=repositories&sort=updated"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-container hover:text-primary underline underline-offset-4 font-semibold"
            >
              Explore all repositories on GitHub →
            </a>
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 my-8">
          {[
            {
              name: 'ShowMe',
              description: 'A visual assistant that highlights the next click on a screenshot. You can review and mask private details in your browser before uploading.',
              site: 'https://showme-web-delta.vercel.app/',
              action: 'Try ShowMe',
            },
            {
              name: 'Pressflick',
              description: 'A browser video editor that holds one word still as the pages around it change. Export a 1080p match cut without uploading footage.',
              site: 'https://pressflick.vercel.app/editor.html',
              action: 'Open editor',
            },
          ].map(({ name, description, site, action }) => (
            <article key={name} className="glass-panel rounded-md p-6 flex flex-col gap-3">
              <h3 className="font-display text-xl text-on-surface">{name}</h3>
              <p className="font-body text-body-md text-on-surface-variant flex-1">{description}</p>
              <div className="flex flex-wrap gap-5 font-label text-sm">
                <a className="text-neon-green hover:underline" href={site}>{action} ↗</a>
                <a className="text-primary-container hover:underline" href={`https://github.com/jeevesh2515/${name.toLowerCase()}`}>{name} on GitHub ↗</a>
              </div>
            </article>
          ))}
        </div>

        {/* Section Title */}
        <div className="reveal-up flex items-center justify-end gap-4 mb-8">
          <span className="font-display text-lg text-on-surface uppercase tracking-wider">ENGINEERING CASE STUDIES</span>
          <Terminal size={20} className="text-cyber-purple" />
        </div>

        <div className="space-y-8">
          {PROJECTS.map((project, i) => {
            const currentStepIdx = activeSteps[project.name] ?? 0;
            const currentStep = project.steps[currentStepIdx] || project.steps[0];

            return (
              <article
                key={project.name}
                id={project.id}
                className={`reveal-up scroll-mt-32 glass-panel rounded-sm p-0 overflow-hidden group border relative transition-all duration-300 hover:shadow-[0_10px_40px_rgba(184,71,255,0.15)] ${
                  project.featured
                    ? 'border-primary-container/60 shadow-[0_0_25px_rgba(184,71,255,0.12)]'
                    : 'border-outline-variant hover:border-primary-container'
                }`}
                style={{ transitionDelay: `${(i + 1) * 0.08}s` }}
              >
                {/* Scanning Line */}
                <div className="scanning-line" />

                <div className="grid lg:grid-cols-[minmax(0,1fr)_360px] gap-0 relative z-20">
                  {/* Left Column: Project Details & Case Study */}
                  <div className="min-w-0 p-5 md:p-8 flex flex-col justify-between md:pl-10">
                    <div>
                      {/* Dedicated Project Meta Bar: Clear labels with 0% text blockage */}
                      <div className="flex items-center justify-between flex-wrap gap-2 mb-3 pb-2.5 border-b border-glass-border/40">
                        <div className="flex items-center gap-2 flex-wrap">
                          {project.featured && (
                            <span className="font-label text-[11px] text-amber-300 bg-gradient-to-r from-amber-500/20 via-purple-500/20 to-primary-container/20 border border-amber-400/50 px-3 py-0.5 rounded-sm flex items-center gap-1.5 font-bold uppercase tracking-wider shadow-[0_0_12px_rgba(251,191,36,0.2)]">
                              <Star size={11} className="text-amber-300" fill="currentColor" /> FEATURED
                            </span>
                          )}

                          {project.community && (
                            <span className="font-label text-[11px] text-neon-green bg-neon-green/10 border border-neon-green/40 px-3 py-0.5 rounded-sm flex items-center gap-1.5 font-bold uppercase tracking-wider shadow-[0_0_12px_rgba(57,255,20,0.2)]">
                              <Users size={11} className="text-neon-green" /> OPEN-SOURCE COMMUNITY
                            </span>
                          )}

                          <span className="font-terminal text-[10px] text-outline uppercase tracking-wider px-2 py-0.5 border border-outline-variant/40 rounded-sm bg-surface/40">
                            {project.language}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          {project.status && (
                            <div className="font-label text-[11px] text-neon-green flex items-center gap-1.5 bg-neon-green/5 border-neon-green/30 px-2.5 py-0.5 rounded-sm border font-semibold">
                              <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" /> {project.status}
                            </div>
                          )}
                          <span className="font-terminal text-[11px] text-on-surface-variant hidden sm:inline">{project.dateRange}</span>
                        </div>
                      </div>

                      {/* Title Header */}
                      <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface tracking-wide mb-2">
                        {project.name}
                      </h3>

                      <h4 className={`font-label text-label-mono ${project.taglineColor} mb-4 uppercase flex items-center gap-2 text-xs md:text-sm`}>
                        <span className={`w-1 h-4 ${project.taglineColor.replace('text-', 'bg-')}`} /> {project.tagline}
                      </h4>
                      <p className="font-body text-body-md text-on-surface-variant mb-6 leading-relaxed">{project.description}</p>

                      {/* Mini case study — Problem / Approach / Result */}
                      <details className="mb-6 group/case">
                        <summary className="cursor-pointer font-label text-[11px] text-primary-container tracking-widest uppercase hover:text-primary transition-colors list-none flex items-center gap-2 font-semibold">
                          <span className="w-3 h-3 border border-primary-container/50 rotate-45 group-open/case:rotate-[225deg] transition-transform duration-300" />
                          System Architecture: Problem → Approach → Outcome
                        </summary>
                        <div className="mt-4 space-y-3 font-body text-sm text-on-surface-variant border-l-2 border-primary-container/30 pl-4">
                          <div>
                            <span className="font-label text-[10px] text-error tracking-widest uppercase block mb-1 font-bold">Challenge</span>
                            {project.problem}
                          </div>
                          <div>
                            <span className="font-label text-[10px] text-primary-container tracking-widest uppercase block mb-1 font-bold">Engineering Approach</span>
                            {project.approach}
                          </div>
                          <div>
                            <span className="font-label text-[10px] text-neon-green tracking-widest uppercase block mb-1 font-bold">Outcome</span>
                            {project.result}
                          </div>
                        </div>
                      </details>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.techStack.map((tech) => (
                          <span key={tech} className="tech-tag font-label text-[11px] px-3 py-1.5 border border-surface-variant rounded-sm text-on-surface cursor-default bg-surface/50">
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Stats */}
                      <div className="flex flex-wrap gap-6 mb-6">
                        {project.stats.map((stat, j) => (
                          <div key={j} className="text-center">
                            <div className="font-terminal text-primary text-lg font-bold">{stat.value}</div>
                            <div className="font-label text-[10px] text-on-surface-variant tracking-wider uppercase">{stat.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Links + Date */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-outline-variant/30">
                      <div className="flex flex-wrap items-center gap-4">
                        {project.id && (
                          <a
                            href={`/case-studies/${project.id}/`}
                            className="font-label text-label-mono text-primary underline underline-offset-4"
                            aria-label={`Read the ${project.name} case study`}
                          >
                            Read case study →
                          </a>
                        )}
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 font-label text-label-mono text-primary-container hover:text-primary transition-colors btn-border-draw pb-1"
                          aria-label={`View ${project.name} repository on GitHub`}
                        >
                          <Github size={14} /> GitHub <ExternalLink size={12} />
                        </a>
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 font-label text-label-mono text-neon-green hover:text-neon-green/80 transition-colors btn-border-draw pb-1"
                            aria-label={`Visit the website for ${project.name}`}
                          >
                            <Sparkles size={13} /> Visit site <ExternalLink size={12} />
                          </a>
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-terminal text-xs text-on-surface-variant">{project.dateRange}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Clean Interactive Runtime Execution Simulator */}
                  <div className="hidden md:flex bg-black/85 border-l border-surface-variant p-4 flex-col justify-between font-terminal text-[12px] text-on-surface-variant leading-relaxed">
                    <div>
                      {/* Terminal Header: Clean with no overlapping ribbons */}
                      <div className="flex items-center justify-between border-b border-surface-variant pb-2.5 mb-3">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="w-2.5 h-2.5 rounded-full bg-error/80 shrink-0" />
                          <span className="w-2.5 h-2.5 rounded-full bg-primary-container/80 shrink-0" />
                          <span className="w-2.5 h-2.5 rounded-full bg-neon-green/80 shrink-0" />
                          <span className="ml-2 text-surface-variant font-label text-[10px] uppercase tracking-widest truncate">
                            {project.name.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.{project.language === 'Python' ? 'py' : 'ts'}
                          </span>
                        </div>
                        <div className="font-terminal text-[10px] text-neon-green flex items-center gap-1 shrink-0 ml-2">
                          <Play size={10} className="text-neon-green animate-pulse" /> PSEUDOCODE
                        </div>
                      </div>

                      {/* Interactive Step Selectors */}
                      <div className="grid grid-cols-4 gap-1 mb-3">
                        {project.steps.map((_, sIdx) => {
                          const isActive = currentStepIdx === sIdx;
                          return (
                            <button
                              key={sIdx}
                              onClick={() => handleStepChange(project.name, sIdx)}
                              className={`px-1.5 py-1 rounded text-[10px] font-terminal uppercase tracking-tight text-center transition-all cursor-pointer border ${
                                isActive
                                  ? 'border-primary bg-primary/15 text-white font-bold shadow-[0_0_8px_rgba(251,191,36,0.3)]'
                                  : 'border-outline-variant/40 text-outline hover:text-on-surface hover:bg-surface/50'
                              }`}
                            >
                              0{sIdx + 1}
                            </button>
                          );
                        })}
                      </div>

                      {/* Active Stage Indicator */}
                      <div className="bg-surface/40 p-2 rounded border border-outline-variant/30 mb-3 flex items-center justify-between">
                        <div className="min-w-0 flex-1">
                          <span className="text-[10px] text-primary font-bold block truncate">
                            NODE 0{currentStepIdx + 1}: {currentStep.name}
                          </span>
                          <span className="text-[9px] text-on-surface-variant block truncate">
                            {currentStep.detail}
                          </span>
                        </div>
                        <span className="text-[10px] font-bold text-secondary-container bg-secondary-container/10 px-2 py-0.5 rounded border border-secondary-container/30 shrink-0 ml-2">
                          {currentStep.latency}
                        </span>
                      </div>

                      {/* Syntax Code Preview */}
                      <pre className="overflow-x-auto text-[11px] leading-relaxed text-gray-300 max-h-[160px] scrollbar-thin bg-black/60 p-2.5 rounded border border-white/5 font-mono">
                        <code>{currentStep.code}</code>
                      </pre>

                      {/* Special Embedded Waveform for VoxFlow Voice Agent */}
                      {project.name.includes('VoxFlow') && <MiniVoiceWaveform />}
                    </div>

                    <div className="border-t border-surface-variant pt-3 space-y-1 mt-3">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="text-outline uppercase tracking-wider flex items-center gap-1">
                          <CheckCircle2 size={11} className="text-neon-green" /> STATUS
                        </span>
                        <span className="text-neon-green font-bold">{project.status}</span>
                      </div>
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="text-outline uppercase tracking-wider">{project.stats[0]?.label}</span>
                        <span className="text-primary font-bold">{project.stats[0]?.value}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* View all on GitHub CTA */}
        <div className="text-center mt-12 reveal-up">
          <a
            href="https://github.com/jeevesh2515?tab=repositories&sort=updated"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-primary-container/50 text-primary-container font-label text-label-mono tracking-widest uppercase rounded transition-all hover:bg-primary-container/10 hover:border-primary-container hover:shadow-[0_0_20px_rgba(184,71,255,0.3)]"
          >
            <Github size={16} /> View all open-source repositories on GitHub <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
