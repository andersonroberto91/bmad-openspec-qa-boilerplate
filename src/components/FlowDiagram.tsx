export function FlowDiagram() {
  const steps = [
    {
      icon: "📄",
      label: "Regra de Negócio",
      sublabel: "docs/rules/*.md",
      color: "blue",
      arrow: true,
    },
    {
      icon: "🤖",
      label: "Spec Agent",
      sublabel: "Ollama / Gemini / Groq",
      color: "violet",
      arrow: true,
    },
    {
      icon: "📋",
      label: "OpenSpec",
      sublabel: "specs/domains/*.spec.md",
      color: "green",
      arrow: true,
    },
    {
      icon: "🤖",
      label: "QA Agent",
      sublabel: "Code Generator",
      color: "violet",
      arrow: true,
    },
    {
      icon: "✅",
      label: "Playwright Test",
      sublabel: "src/domains/*.test.ts",
      color: "emerald",
      arrow: true,
    },
    {
      icon: "📊",
      label: "Reports",
      sublabel: "HTML / Allure / JSON",
      color: "orange",
      arrow: false,
    },
  ];

  const colorMap: Record<string, { bg: string; border: string; text: string }> = {
    blue: { bg: "bg-blue-500/10", border: "border-blue-500/40", text: "text-blue-300" },
    violet: { bg: "bg-violet-500/10", border: "border-violet-500/40", text: "text-violet-300" },
    green: { bg: "bg-green-500/10", border: "border-green-500/40", text: "text-green-300" },
    emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/40", text: "text-emerald-300" },
    orange: { bg: "bg-orange-500/10", border: "border-orange-500/40", text: "text-orange-300" },
  };

  return (
    <div className="rounded-xl border border-slate-700/60 bg-slate-900/60 p-6">
      <h3 className="text-sm font-bold text-white mb-2">🔄 AI-Driven Test Generation Pipeline</h3>
      <p className="text-xs text-slate-400 mb-6">Fluxo completo: da regra de negócio ao relatório de teste</p>

      <div className="flex flex-wrap items-center gap-2">
        {steps.map((step, i) => {
          const c = colorMap[step.color] || colorMap.blue;
          return (
            <div key={i} className="flex items-center gap-2">
              <div className={`rounded-xl border ${c.border} ${c.bg} p-3 text-center min-w-[100px]`}>
                <div className="text-2xl mb-1">{step.icon}</div>
                <div className={`text-[11px] font-bold ${c.text}`}>{step.label}</div>
                <div className="text-[9px] text-slate-500 font-mono mt-0.5">{step.sublabel}</div>
              </div>
              {step.arrow && (
                <div className="text-slate-500 text-lg font-bold flex-shrink-0">→</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-slate-700/40 grid grid-cols-2 md:grid-cols-3 gap-3">
        {[
          { icon: "📄", label: "Business Rule", desc: "Documentação de negócio em Markdown" },
          { icon: "🤖", label: "AI Agent", desc: "Processa contexto e gera artefatos" },
          { icon: "📋", label: "OpenSpec", desc: "Gherkin + metadata BMAD" },
          { icon: "✅", label: "Playwright Test", desc: "TypeScript com Business Capabilities" },
          { icon: "📊", label: "Report", desc: "HTML, JSON, Allure integrado" },
          { icon: "♻️", label: "Ciclo Contínuo", desc: "Agentes revisam e atualizam specs" },
        ].map((item) => (
          <div key={item.label} className="flex items-start gap-2">
            <span className="text-base">{item.icon}</span>
            <div>
              <p className="text-[11px] font-semibold text-slate-300">{item.label}</p>
              <p className="text-[10px] text-slate-500">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
