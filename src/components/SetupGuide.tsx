import { useState } from "react";

const steps = [
  {
    step: "01",
    title: "Clone e Instale",
    icon: "📦",
    commands: [
      "git clone https://github.com/yourorg/qa-intelligence-hub.git",
      "cd qa-intelligence-hub",
      "npm install",
      "npx playwright install",
    ],
    note: "Instala Playwright, TypeScript e todas as dependências do projeto.",
  },
  {
    step: "02",
    title: "Configure o Motor de IA",
    icon: "🤖",
    commands: [
      "# Opção A: Ollama (local, gratuito)",
      "brew install ollama  # ou: curl -fsSL https://ollama.ai/install.sh | sh",
      "ollama pull llama3",
      "",
      "# Opção B: Copie e edite o .env",
      "cp .env.example .env.local",
      "# Adicione: GEMINI_API_KEY= ou GROQ_API_KEY=",
    ],
    note: "Ollama roda 100% localmente. Gemini e Groq oferecem tiers gratuitos generosos.",
  },
  {
    step: "03",
    title: "Configure o Ambiente de Teste",
    icon: "⚙️",
    commands: [
      "# .env.local",
      "BASE_URL=http://localhost:3000",
      "API_BASE_URL=http://localhost:8080",
      "AI_PROVIDER=ollama   # | gemini | groq",
      "AI_MODEL=llama3",
      "OLLAMA_BASE_URL=http://localhost:11434",
    ],
    note: "Configure as URLs e o provider de IA. Todos os valores têm fallbacks sensatos.",
  },
  {
    step: "04",
    title: "Gere Specs com o Spec Agent",
    icon: "📋",
    commands: [
      "# Gera especificação OpenSpec a partir de regra de negócio",
      "npm run generate:spec -- \\",
      "  --domain Authentication \\",
      "  --capability 'User Login' \\",
      "  --rule docs/rules/login.md",
      "",
      "# Output: specs/domains/authentication/user-login.spec.md",
    ],
    note: "O Spec Agent lê a regra de negócio e gera cenários Gherkin com tags BMAD automaticamente.",
  },
  {
    step: "05",
    title: "Gere Testes com o QA Agent",
    icon: "🤖",
    commands: [
      "# Gera código Playwright a partir da OpenSpec",
      "npm run generate:test -- \\",
      "  --spec specs/domains/authentication/auth-flow.spec.md \\",
      "  --domain authentication",
      "",
      "# Output: src/domains/authentication/auth.test.ts",
    ],
    note: "O QA Agent gera código TypeScript com Business Capabilities prontos para execução.",
  },
  {
    step: "06",
    title: "Execute e Reporte",
    icon: "▶️",
    commands: [
      "# Executa todos os testes",
      "npm test",
      "",
      "# Executa por tag (smoke, regression, security...)",
      "npm run test:smoke",
      "npm run test:security",
      "",
      "# Abre relatório HTML",
      "npm run test:report",
    ],
    note: "Relatórios HTML, JSON e Allure gerados automaticamente em reports/.",
  },
];

export function SetupGuide() {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleCopy = (idx: number, commands: string[]) => {
    const text = commands.filter(c => !c.startsWith("#") && c.trim()).join("\n");
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div className="space-y-4">
      {steps.map((step, i) => (
        <div
          key={step.step}
          className="rounded-xl border border-slate-700/60 bg-slate-900/60 overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700/40 bg-slate-800/40">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold font-mono text-slate-500 bg-slate-800 px-2 py-1 rounded-md border border-slate-700/60">
                STEP {step.step}
              </span>
              <span className="text-lg">{step.icon}</span>
              <h3 className="text-sm font-bold text-white">{step.title}</h3>
            </div>
            <button
              onClick={() => handleCopy(i, step.commands)}
              className="text-[11px] px-3 py-1.5 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              {copiedIdx === i ? "✓ Copiado!" : "⎘ Copiar"}
            </button>
          </div>

          {/* Commands */}
          <div className="bg-[#0d1117] p-4">
            {step.commands.map((cmd, j) => (
              <div key={j} className="flex items-start gap-2 min-h-[22px]">
                {cmd.trim() === "" ? (
                  <div className="h-3" />
                ) : cmd.startsWith("#") ? (
                  <span className="text-[11px] font-mono text-slate-500 italic leading-relaxed">
                    {cmd}
                  </span>
                ) : (
                  <>
                    <span className="text-emerald-500 font-mono text-[11px] flex-shrink-0 mt-0.5 select-none">$</span>
                    <span className="text-slate-200 font-mono text-[11px] leading-relaxed">{cmd}</span>
                  </>
                )}
              </div>
            ))}
          </div>

          {/* Note */}
          <div className="px-5 py-3 bg-slate-800/20 border-t border-slate-700/40">
            <p className="text-[11px] text-slate-400">
              <span className="text-slate-500 font-semibold">ℹ️ </span>
              {step.note}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
