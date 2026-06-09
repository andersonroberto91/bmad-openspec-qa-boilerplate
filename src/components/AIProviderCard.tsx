const badgeMap: Record<string, string> = {
  green: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
  blue: "bg-blue-500/20 text-blue-300 border border-blue-500/30",
  orange: "bg-orange-500/20 text-orange-300 border border-orange-500/30",
};

interface Provider {
  name: string;
  models: string[];
  badge: string;
  badgeColor: string;
  description: string;
  icon: string;
  setup: string;
}

export function AIProviderCard({ provider }: { provider: Provider }) {
  return (
    <div className="rounded-xl border border-slate-700/60 bg-slate-900/60 p-5 hover:border-slate-600/60 transition-all duration-200 hover:-translate-y-0.5">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{provider.icon}</span>
          <div>
            <h3 className="font-bold text-white text-sm">{provider.name}</h3>
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${badgeMap[provider.badgeColor] || badgeMap.green}`}>
              {provider.badge}
            </span>
          </div>
        </div>
      </div>

      <p className="text-[12px] text-slate-400 mb-3 leading-relaxed">
        {provider.description}
      </p>

      {/* Models */}
      <div className="mb-3">
        <p className="text-[10px] text-slate-500 mb-2 uppercase font-semibold tracking-wider">Modelos</p>
        <div className="flex flex-wrap gap-1.5">
          {provider.models.map((model) => (
            <span
              key={model}
              className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700/60"
            >
              {model}
            </span>
          ))}
        </div>
      </div>

      {/* Setup */}
      <div className="p-2.5 rounded-lg bg-black/40 border border-slate-700/40">
        <p className="text-[10px] text-slate-500 mb-1 uppercase font-semibold">Setup</p>
        <code className="text-[11px] text-emerald-300 font-mono">{provider.setup}</code>
      </div>
    </div>
  );
}
