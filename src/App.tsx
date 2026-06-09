import { useState } from "react";
import { FileTree } from "./components/FileTree";
import { CodeViewer } from "./components/CodeViewer";
import { BMadDomainCard } from "./components/BMadDomainCard";
import { AIProviderCard } from "./components/AIProviderCard";
import { FlowDiagram } from "./components/FlowDiagram";
import { StatsBar } from "./components/StatsBar";
import { SetupGuide } from "./components/SetupGuide";
import {
  projectTree,
  codeFiles,
  stats,
  aiProviders,
  bmadDomains,
} from "./data/boilerplate";

type Tab = "overview" | "structure" | "code" | "agents" | "setup";

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: "overview", label: "Visão Geral", icon: "🏠" },
  { id: "structure", label: "Estrutura BMAD", icon: "🏗️" },
  { id: "code", label: "Código & Specs", icon: "💻" },
  { id: "agents", label: "Agentes de IA", icon: "🤖" },
  { id: "setup", label: "Guia de Setup", icon: "🚀" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  // Filter code files by category for the agents tab
  const agentFiles = codeFiles.filter((f) =>
    ["spec-agent", "qa-agent", "ai-client"].includes(f.id)
  );
  const testFiles = codeFiles.filter((f) =>
    ["auth-spec", "auth-test", "auth-capability", "auth-fixtures"].includes(f.id)
  );
  const configFiles = codeFiles.filter((f) =>
    ["playwright-config", "package-json", "tsconfig", "bmad-types", "data-factory"].includes(f.id)
  );

  return (
    <div className="min-h-screen bg-[#070b14] text-white">
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <header className="border-b border-slate-800/80 bg-[#070b14]/90 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
                <span className="text-lg">🧠</span>
              </div>
              <div>
                <h1 className="text-sm font-bold text-white leading-none">
                  QA Intelligence Hub
                </h1>
                <p className="text-[10px] text-slate-500 leading-none mt-0.5">
                  BMAD · OpenSpec · AI Agents · Playwright
                </p>
              </div>
            </div>

            {/* Badges */}
            <div className="hidden md:flex items-center gap-2">
              <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/25">
                TypeScript
              </span>
              <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/25">
                Playwright
              </span>
              <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                Open Source
              </span>
              <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-orange-500/15 text-orange-300 border border-orange-500/25">
                AI-Powered
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ── Hero ────────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-slate-800/60">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-600/8 blur-[120px] rounded-full" />
          <div className="absolute top-20 left-1/4 w-[300px] h-[200px] bg-blue-600/5 blur-[80px] rounded-full" />
          <div className="absolute top-10 right-1/4 w-[250px] h-[150px] bg-indigo-600/5 blur-[60px] rounded-full" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-20">
          <div className="text-center max-w-4xl mx-auto">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
              <span className="text-xs font-semibold text-violet-300">
                Boilerplate para QA Moderno e Inteligente
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 leading-[1.05]">
              <span className="text-white">QA Automation</span>
              <br />
              <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-blue-400 bg-clip-text text-transparent">
                com BMAD + IA
              </span>
            </h2>

            <p className="text-slate-400 text-lg md:text-xl leading-relaxed mb-8 max-w-3xl mx-auto">
              Boilerplate completo que integra{" "}
              <span className="text-violet-300 font-semibold">BMAD</span> (organização por domínios de negócio),{" "}
              <span className="text-green-300 font-semibold">OpenSpec</span> (especificações em Markdown/Gherkin) e{" "}
              <span className="text-orange-300 font-semibold">Agentes de IA</span> que geram e revisam testes autonomamente.
            </p>

            {/* Key concepts */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 text-left">
              {[
                {
                  icon: "🏗️",
                  title: "BMAD Architecture",
                  desc: "Testes organizados por Capacidades de Negócio e Fluxos de Valor — não por estrutura visual de páginas.",
                  color: "blue",
                },
                {
                  icon: "📋",
                  title: "OpenSpec",
                  desc: "Especificações abertas em Markdown + Gherkin que qualquer stakeholder pode ler e validar.",
                  color: "green",
                },
                {
                  icon: "🤖",
                  title: "AI Agents",
                  desc: "Agentes .md com personas definidas que usam Ollama, Gemini ou Groq para gerar testes autonomamente.",
                  color: "violet",
                },
              ].map((item) => {
                const colorMap: Record<string, string> = {
                  blue: "border-blue-500/30 bg-blue-500/5",
                  green: "border-emerald-500/30 bg-emerald-500/5",
                  violet: "border-violet-500/30 bg-violet-500/5",
                };
                const textColor: Record<string, string> = {
                  blue: "text-blue-300",
                  green: "text-emerald-300",
                  violet: "text-violet-300",
                };
                return (
                  <div
                    key={item.title}
                    className={`rounded-xl border ${colorMap[item.color]} p-5`}
                  >
                    <div className="text-2xl mb-3">{item.icon}</div>
                    <h3 className={`font-bold text-sm mb-2 ${textColor[item.color]}`}>
                      {item.title}
                    </h3>
                    <p className="text-slate-400 text-[12px] leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Stats */}
            <StatsBar stats={stats} />
          </div>
        </div>
      </section>

      {/* ── Navigation Tabs ────────────────────────────────────────────────── */}
      <div className="sticky top-16 z-40 border-b border-slate-800/80 bg-[#070b14]/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-4 text-sm font-semibold whitespace-nowrap border-b-2 transition-all duration-200 ${
                  activeTab === tab.id
                    ? "border-violet-500 text-violet-300"
                    : "border-transparent text-slate-500 hover:text-slate-300 hover:border-slate-600"
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main Content ────────────────────────────────────────────────────── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">

        {/* ── OVERVIEW TAB ─────────────────────────────────────────────────── */}
        {activeTab === "overview" && (
          <div className="space-y-10">
            {/* Architecture Flow */}
            <section>
              <SectionHeader
                icon="🔄"
                title="Pipeline de Geração de Testes com IA"
                desc="Do requisito de negócio ao teste executável — de forma autônoma"
              />
              <FlowDiagram />
            </section>

            {/* BMAD Domains */}
            <section>
              <SectionHeader
                icon="🏢"
                title="Domínios de Negócio (BMAD)"
                desc="Testes organizados por Capacidades e Fluxos de Valor, não por estrutura de páginas"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {bmadDomains.map((domain) => (
                  <BMadDomainCard key={domain.name} domain={domain} />
                ))}
              </div>
            </section>

            {/* AI Providers */}
            <section>
              <SectionHeader
                icon="🧠"
                title="Motores de IA Suportados"
                desc="Todos gratuitos — local com Ollama ou cloud com Gemini/Groq"
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {aiProviders.map((p) => (
                  <AIProviderCard key={p.name} provider={p} />
                ))}
              </div>
            </section>

            {/* Comparison: POM vs BMAD */}
            <section>
              <SectionHeader
                icon="⚖️"
                title="BMAD vs Page Object Model"
                desc="Por que organizar por domínio de negócio ao invés de páginas"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-5">
                  <h3 className="text-red-300 font-bold text-sm mb-3 flex items-center gap-2">
                    <span>❌</span> Page Object Model Puro
                  </h3>
                  <div className="space-y-2 font-mono text-[11px] text-slate-400 bg-black/30 rounded-lg p-4">
                    <p className="text-slate-500">// Estrutura acoplada à UI</p>
                    <p><span className="text-red-400">pages/</span></p>
                    <p className="pl-4"><span className="text-slate-400">LoginPage.ts</span></p>
                    <p className="pl-4"><span className="text-slate-400">DashboardPage.ts</span></p>
                    <p className="pl-4"><span className="text-slate-400">CheckoutPage.ts</span></p>
                    <p className="pl-4"><span className="text-slate-400">CartPage.ts</span></p>
                    <p className="mt-3 text-slate-500">// Acoplado à estrutura visual</p>
                    <p><span className="text-slate-300">class</span> <span className="text-red-300">LoginPage</span> {"{"}</p>
                    <p className="pl-4"><span className="text-slate-500">// O que acontece se a UI mudar?</span></p>
                    <p className="pl-4"><span className="text-slate-300">fillEmail</span>(email: string) {"{"}</p>
                    <p className="pl-8 text-slate-500">...</p>
                    <p className="pl-4">{"}"}</p>
                    <p>{"}"}</p>
                  </div>
                  <ul className="mt-3 space-y-1">
                    {[
                      "Acoplado à estrutura visual",
                      "Quebra quando a UI muda",
                      "Não reflete lógica de negócio",
                      "Difícil de entender pelo produto",
                    ].map((item) => (
                      <li key={item} className="text-[11px] text-red-300 flex items-center gap-1.5">
                        <span className="text-red-500">✗</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-5">
                  <h3 className="text-emerald-300 font-bold text-sm mb-3 flex items-center gap-2">
                    <span>✅</span> BMAD Business Capability
                  </h3>
                  <div className="space-y-2 font-mono text-[11px] text-slate-400 bg-black/30 rounded-lg p-4">
                    <p className="text-slate-500">// Estrutura orientada ao negócio</p>
                    <p><span className="text-emerald-400">domains/</span></p>
                    <p className="pl-4"><span className="text-emerald-300">authentication/</span></p>
                    <p className="pl-8"><span className="text-slate-400">auth.capability.ts</span></p>
                    <p className="pl-4"><span className="text-emerald-300">checkout/</span></p>
                    <p className="pl-8"><span className="text-slate-400">checkout.capability.ts</span></p>
                    <p className="mt-3 text-slate-500">// Orientado à capacidade de negócio</p>
                    <p><span className="text-slate-300">class</span> <span className="text-emerald-300">AuthenticationCapability</span> {"{"}</p>
                    <p className="pl-4"><span className="text-slate-500">// UI é detalhe de impl.</span></p>
                    <p className="pl-4"><span className="text-slate-300">authenticateUser</span>(creds) {"{"}</p>
                    <p className="pl-8 text-slate-500">...</p>
                    <p className="pl-4">{"}"}</p>
                    <p>{"}"}</p>
                  </div>
                  <ul className="mt-3 space-y-1">
                    {[
                      "Resiliente a mudanças de UI",
                      "Linguagem do negócio",
                      "Produto entende os testes",
                      "Mapeado ao valor entregue",
                    ].map((item) => (
                      <li key={item} className="text-[11px] text-emerald-300 flex items-center gap-1.5">
                        <span className="text-emerald-500">✓</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ── STRUCTURE TAB ─────────────────────────────────────────────────── */}
        {activeTab === "structure" && (
          <div className="space-y-8">
            <section>
              <SectionHeader
                icon="🏗️"
                title="Estrutura de Pastas — BMAD Architecture"
                desc="Organização por Domínios de Negócio, Capacidades e Fluxos de Valor"
              />
              <FileTree nodes={projectTree} />
            </section>

            <section>
              <SectionHeader
                icon="📐"
                title="Princípios de Organização BMAD"
                desc="Como cada diretório mapeia para conceitos de negócio"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    path: "docs/agents/",
                    icon: "🤖",
                    concept: "AI Agent Definitions",
                    desc: "Personas de IA em Markdown que definem como cada agente deve se comportar, que contexto deve usar e qual output deve produzir.",
                    color: "violet",
                  },
                  {
                    path: "specs/domains/",
                    icon: "📋",
                    concept: "OpenSpec por Domínio",
                    desc: "Especificações abertas em Gherkin organizadas por domínio de negócio. Qualquer pessoa (dev, PO, QA) pode ler e entender.",
                    color: "green",
                  },
                  {
                    path: "src/domains/",
                    icon: "🏢",
                    concept: "Business Capabilities",
                    desc: "Implementação dos testes organizada por capacidade de negócio. Cada domínio tem sua própria capability, steps, fixtures e testes.",
                    color: "blue",
                  },
                  {
                    path: "src/shared/",
                    icon: "🔗",
                    concept: "Cross-Domain Utilities",
                    desc: "Código compartilhado entre domínios: types BMAD, factories de dados, cliente de IA e fixtures base.",
                    color: "orange",
                  },
                ].map((item) => {
                  const c: Record<string, string> = {
                    violet: "border-violet-500/30 bg-violet-500/5 text-violet-300",
                    green: "border-emerald-500/30 bg-emerald-500/5 text-emerald-300",
                    blue: "border-blue-500/30 bg-blue-500/5 text-blue-300",
                    orange: "border-orange-500/30 bg-orange-500/5 text-orange-300",
                  };
                  return (
                    <div key={item.path} className={`rounded-xl border p-5 ${c[item.color]}`}>
                      <div className="flex items-start gap-3">
                        <span className="text-2xl flex-shrink-0">{item.icon}</span>
                        <div>
                          <code className="text-[11px] font-mono text-slate-400 bg-black/30 px-2 py-0.5 rounded">
                            {item.path}
                          </code>
                          <h3 className="font-bold text-sm mt-2 mb-1">{item.concept}</h3>
                          <p className="text-[12px] text-slate-400 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Domain architecture */}
            <section>
              <SectionHeader
                icon="🔬"
                title="Anatomia de um Domínio BMAD"
                desc="Os 4 arquivos que compõem cada domínio de teste"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    file: "*.capability.ts",
                    icon: "⚙️",
                    role: "Business Capability",
                    desc: "Encapsula TODAS as ações de negócio do domínio. UI é detalhe de implementação.",
                    color: "orange",
                    example: "auth.authenticateUser(credentials)",
                  },
                  {
                    file: "*.fixtures.ts",
                    icon: "🔩",
                    role: "Playwright Fixtures",
                    desc: "Injeção de dependências automática. Setup e teardown por teste garantidos.",
                    color: "pink",
                    example: "test.extend<AuthFixtures>(authFixtures)",
                  },
                  {
                    file: "*.steps.ts",
                    icon: "🔧",
                    role: "Step Definitions",
                    desc: "Mapeamento de steps Gherkin para chamadas de Business Capabilities.",
                    color: "yellow",
                    example: "Given('user is logged in', () => ...)",
                  },
                  {
                    file: "*.test.ts",
                    icon: "✅",
                    role: "Test Suite",
                    desc: "Orquestra capabilities e fixtures. Cada teste é um cenário de negócio completo.",
                    color: "emerald",
                    example: "test('@smoke Login bem-sucedido')",
                  },
                ].map((item) => {
                  const c: Record<string, { bg: string; border: string; text: string }> = {
                    orange: { bg: "bg-orange-500/5", border: "border-orange-500/30", text: "text-orange-300" },
                    pink: { bg: "bg-pink-500/5", border: "border-pink-500/30", text: "text-pink-300" },
                    yellow: { bg: "bg-yellow-500/5", border: "border-yellow-500/30", text: "text-yellow-300" },
                    emerald: { bg: "bg-emerald-500/5", border: "border-emerald-500/30", text: "text-emerald-300" },
                  };
                  const col = c[item.color] || c.orange;
                  return (
                    <div key={item.file} className={`rounded-xl border ${col.border} ${col.bg} p-5`}>
                      <div className="text-2xl mb-3">{item.icon}</div>
                      <code className={`text-[10px] font-mono ${col.text} block mb-2`}>
                        {item.file}
                      </code>
                      <h3 className="font-bold text-sm text-white mb-2">{item.role}</h3>
                      <p className="text-[11px] text-slate-400 leading-relaxed mb-3">{item.desc}</p>
                      <div className="p-2 bg-black/30 rounded-lg">
                        <code className="text-[10px] text-emerald-300 font-mono">{item.example}</code>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ── CODE TAB ──────────────────────────────────────────────────────── */}
        {activeTab === "code" && (
          <div className="space-y-10">
            {/* OpenSpec + Tests */}
            <section>
              <SectionHeader
                icon="🧪"
                title="OpenSpec & Implementação — Domínio de Autenticação"
                desc="Exemplo completo: da spec Gherkin ao código Playwright com Business Capabilities"
              />
              <CodeViewer files={testFiles} />
            </section>

            {/* Config Files */}
            <section>
              <SectionHeader
                icon="⚙️"
                title="Configurações do Projeto"
                desc="playwright.config.ts, package.json, tsconfig.json e tipos BMAD"
              />
              <CodeViewer files={configFiles} />
            </section>
          </div>
        )}

        {/* ── AGENTS TAB ────────────────────────────────────────────────────── */}
        {activeTab === "agents" && (
          <div className="space-y-10">
            <section>
              <SectionHeader
                icon="🤖"
                title="Agentes de IA — Personas em Markdown"
                desc="Arquivos .md que definem comportamento, contexto e output de cada agente"
              />

              {/* Agent Architecture */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {[
                  {
                    name: "Spec Agent",
                    icon: "📋",
                    role: "OpenSpec Generator",
                    input: "Regra de negócio (Markdown)",
                    output: "*.spec.md (Gherkin + BMAD metadata)",
                    model: "llama3 / gemini-pro / mixtral",
                    temp: "0.3 (criativo mas estruturado)",
                    color: "violet",
                  },
                  {
                    name: "QA Agent",
                    icon: "✅",
                    role: "Test Code Generator",
                    input: "*.spec.md (OpenSpec)",
                    output: "*.capability.ts + *.test.ts",
                    model: "codellama / deepseek-coder",
                    temp: "0.1 (determinístico para código)",
                    color: "blue",
                  },
                  {
                    name: "Review Agent",
                    icon: "🔍",
                    role: "Code Reviewer & Improver",
                    input: "Código gerado pelo QA Agent",
                    output: "Relatório de qualidade + sugestões",
                    model: "llama3-70b / gemini-1.5-pro",
                    temp: "0.2 (analítico e preciso)",
                    color: "emerald",
                  },
                ].map((agent) => {
                  const c: Record<string, string> = {
                    violet: "border-violet-500/30 bg-violet-500/5 text-violet-300",
                    blue: "border-blue-500/30 bg-blue-500/5 text-blue-300",
                    emerald: "border-emerald-500/30 bg-emerald-500/5 text-emerald-300",
                  };
                  return (
                    <div key={agent.name} className={`rounded-xl border p-5 ${c[agent.color]}`}>
                      <div className="text-3xl mb-3">{agent.icon}</div>
                      <h3 className="font-bold text-white text-sm mb-0.5">{agent.name}</h3>
                      <p className="text-[10px] mb-4">{agent.role}</p>
                      <div className="space-y-2">
                        {[
                          { label: "Input", value: agent.input },
                          { label: "Output", value: agent.output },
                          { label: "Modelo Ideal", value: agent.model },
                          { label: "Temperature", value: agent.temp },
                        ].map((row) => (
                          <div key={row.label}>
                            <p className="text-[9px] text-slate-500 uppercase font-semibold tracking-wider">
                              {row.label}
                            </p>
                            <p className="text-[11px] text-slate-300 font-mono">{row.value}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <CodeViewer files={agentFiles} />
            </section>

            {/* AI Config Reference */}
            <section>
              <SectionHeader
                icon="🔧"
                title="Configuração dos Motores de IA"
                desc="Como configurar cada provider no .env"
              />
              <div className="rounded-xl border border-slate-700/60 bg-[#0d1117] overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-700/60 bg-slate-800/50">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-slate-400 text-xs font-mono ml-2">.env.example</span>
                </div>
                <div className="p-6 font-mono text-[12px] space-y-1">
                  {[
                    ["# ─── AI Engine Configuration ────────────────────────────────────", "comment"],
                    ["", ""],
                    ["# Selecione o provider: ollama | gemini | groq", "comment"],
                    ["AI_PROVIDER=ollama", "key"],
                    ["", ""],
                    ["# ─── Ollama (Local — Gratuito 100%) ────────────────────────────", "comment"],
                    ["OLLAMA_BASE_URL=http://localhost:11434", "key"],
                    ["AI_MODEL=llama3", "key"],
                    ["", ""],
                    ["# ─── Gemini API (Gratuito com limites) ──────────────────────────", "comment"],
                    ["# GEMINI_API_KEY=AIzaSy...", "inactive"],
                    ["# AI_MODEL=gemini-pro", "inactive"],
                    ["", ""],
                    ["# ─── Groq API (Gratuito — muito rápido) ─────────────────────────", "comment"],
                    ["# GROQ_API_KEY=gsk_...", "inactive"],
                    ["# AI_MODEL=llama3-8b-8192", "inactive"],
                    ["", ""],
                    ["# ─── AI Behavior ─────────────────────────────────────────────────", "comment"],
                    ["AI_TEMPERATURE=0.2", "key"],
                    ["AI_MAX_TOKENS=4096", "key"],
                    ["", ""],
                    ["# ─── Test Environment ────────────────────────────────────────────", "comment"],
                    ["BASE_URL=http://localhost:3000", "key"],
                    ["API_BASE_URL=http://localhost:8080", "key"],
                    ["NODE_ENV=local", "key"],
                  ].map(([line, type], i) => (
                    <div key={i} className="flex">
                      <span className="text-slate-600 w-8 flex-shrink-0 select-none text-right mr-4 text-[11px]">
                        {line ? i + 1 : ""}
                      </span>
                      <span
                        className={
                          type === "comment"
                            ? "text-slate-500 italic"
                            : type === "key"
                            ? "text-emerald-300"
                            : type === "inactive"
                            ? "text-slate-600"
                            : ""
                        }
                      >
                        {line || " "}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ── SETUP TAB ─────────────────────────────────────────────────────── */}
        {activeTab === "setup" && (
          <div className="space-y-8">
            <section>
              <SectionHeader
                icon="🚀"
                title="Guia de Setup Passo a Passo"
                desc="Do zero ao primeiro teste gerado por IA em menos de 10 minutos"
              />
              <SetupGuide />
            </section>

            {/* Quick Reference */}
            <section>
              <SectionHeader
                icon="⚡"
                title="Referência Rápida de Comandos"
                desc="Os comandos mais usados no dia a dia"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    category: "🧪 Execução de Testes",
                    commands: [
                      { cmd: "npm test", desc: "Todos os testes" },
                      { cmd: "npm run test:smoke", desc: "Apenas @smoke" },
                      { cmd: "npm run test:regression", desc: "Apenas @regression" },
                      { cmd: "npm run test:security", desc: "Apenas @security" },
                      { cmd: "npm run test:domain:auth", desc: "Domínio de Autenticação" },
                      { cmd: "npm run test:ui", desc: "Com UI interativa" },
                      { cmd: "npm run test:debug", desc: "Modo debug" },
                    ],
                  },
                  {
                    category: "🤖 AI Agents",
                    commands: [
                      { cmd: "npm run generate:spec", desc: "Gera OpenSpec via Spec Agent" },
                      { cmd: "npm run generate:test", desc: "Gera testes via QA Agent" },
                      { cmd: "npm run review:test", desc: "Revisão via Review Agent" },
                      { cmd: "ollama pull llama3", desc: "Download modelo Ollama" },
                      { cmd: "ollama run codellama", desc: "Modelo especializado em código" },
                    ],
                  },
                  {
                    category: "📊 Relatórios",
                    commands: [
                      { cmd: "npm run test:report", desc: "Abre relatório HTML" },
                      { cmd: "allure serve reports/allure-results", desc: "Relatório Allure" },
                      { cmd: "cat reports/json/results.json", desc: "Resultados em JSON" },
                    ],
                  },
                  {
                    category: "⚙️ Desenvolvimento",
                    commands: [
                      { cmd: "npm run typecheck", desc: "Verifica tipos TypeScript" },
                      { cmd: "npm run lint", desc: "ESLint no código" },
                      { cmd: "npm run codegen", desc: "Playwright code generator" },
                    ],
                  },
                ].map((group) => (
                  <div key={group.category} className="rounded-xl border border-slate-700/60 bg-slate-900/60 overflow-hidden">
                    <div className="px-4 py-3 border-b border-slate-700/40 bg-slate-800/40">
                      <h3 className="text-sm font-bold text-white">{group.category}</h3>
                    </div>
                    <div className="p-4 space-y-2">
                      {group.commands.map(({ cmd, desc }) => (
                        <div key={cmd} className="flex items-center justify-between gap-4">
                          <code className="text-[11px] font-mono text-emerald-300 bg-black/30 px-2 py-0.5 rounded flex-shrink-0">
                            {cmd}
                          </code>
                          <span className="text-[11px] text-slate-400 text-right">{desc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Tech Stack */}
            <section>
              <SectionHeader
                icon="📦"
                title="Stack Tecnológica Completa"
                desc="Todas as dependências e suas versões"
              />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {[
                  { name: "Playwright", version: "^1.44", role: "Test Framework", icon: "🎭", color: "violet" },
                  { name: "TypeScript", version: "^5.4", role: "Linguagem", icon: "📘", color: "blue" },
                  { name: "Node.js", version: ">=18", role: "Runtime", icon: "🟢", color: "green" },
                  { name: "Ollama", version: "^0.5", role: "AI Local", icon: "🦙", color: "orange" },
                  { name: "Gemini API", version: "^0.14", role: "AI Cloud", icon: "✨", color: "blue" },
                  { name: "Groq SDK", version: "^0.3", role: "AI Cloud Fast", icon: "⚡", color: "orange" },
                  { name: "OTPAuth", version: "^9.3", role: "TOTP/MFA", icon: "🔐", color: "red" },
                  { name: "Allure", version: "^3.0", role: "Relatórios", icon: "📊", color: "cyan" },
                  { name: "dotenv", version: "^16.4", role: "Config", icon: "⚙️", color: "slate" },
                  { name: "ESLint", version: "^8.57", role: "Linting", icon: "🔍", color: "violet" },
                  { name: "ts-node", version: "^10.9", role: "TS Runtime", icon: "🔧", color: "blue" },
                  { name: "BDD/Gherkin", version: "native", role: "Specs", icon: "📋", color: "green" },
                ].map((tech) => {
                  const c: Record<string, string> = {
                    violet: "border-violet-500/30 bg-violet-500/5",
                    blue: "border-blue-500/30 bg-blue-500/5",
                    green: "border-emerald-500/30 bg-emerald-500/5",
                    orange: "border-orange-500/30 bg-orange-500/5",
                    red: "border-red-500/30 bg-red-500/5",
                    cyan: "border-cyan-500/30 bg-cyan-500/5",
                    slate: "border-slate-500/30 bg-slate-500/5",
                  };
                  return (
                    <div key={tech.name} className={`rounded-xl border ${c[tech.color]} p-4`}>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xl">{tech.icon}</span>
                        <div>
                          <p className="text-xs font-bold text-white">{tech.name}</p>
                          <p className="text-[9px] text-slate-500">{tech.role}</p>
                        </div>
                      </div>
                      <code className="text-[10px] text-slate-400 font-mono">{tech.version}</code>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}
      </main>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <footer className="border-t border-slate-800/60 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
                  <span className="text-sm">🧠</span>
                </div>
                <span className="font-bold text-white">QA Intelligence Hub</span>
              </div>
              <p className="text-[12px] text-slate-500 leading-relaxed">
                Boilerplate open-source para automação de QA moderna e inteligente, combinando BMAD, OpenSpec e Agentes de IA.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-3">Conceitos Chave</h4>
              <ul className="space-y-1">
                {["BMAD Architecture", "OpenSpec (Gherkin)", "Business Capabilities", "Value Stream Mapping", "AI-Driven Testing"].map(item => (
                  <li key={item} className="text-[12px] text-slate-500 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-violet-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-3">Stack</h4>
              <ul className="space-y-1">
                {["TypeScript + Playwright", "Ollama / Gemini / Groq", "BDD / Gherkin", "Allure Reports", "CI/CD Ready"].map(item => (
                  <li key={item} className="text-[12px] text-slate-500 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-blue-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800/60 mt-8 pt-6 text-center">
            <p className="text-[11px] text-slate-600">
              QA Intelligence Hub — Arquitetura BMAD · OpenSpec · AI Agents · Playwright · TypeScript
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SectionHeader({
  icon,
  title,
  desc,
}: {
  icon: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="mb-6">
      <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-1">
        <span>{icon}</span>
        {title}
      </h2>
      <p className="text-sm text-slate-400">{desc}</p>
    </div>
  );
}
