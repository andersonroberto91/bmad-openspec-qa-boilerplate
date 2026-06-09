const colorMap: Record<string, { bg: string; border: string; badge: string; dot: string; text: string; glow: string }> = {
  violet: {
    bg: "bg-violet-500/5",
    border: "border-violet-500/30",
    badge: "bg-violet-500/20 text-violet-300 border border-violet-500/30",
    dot: "bg-violet-400",
    text: "text-violet-400",
    glow: "shadow-violet-500/10",
  },
  emerald: {
    bg: "bg-emerald-500/5",
    border: "border-emerald-500/30",
    badge: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
    dot: "bg-emerald-400",
    text: "text-emerald-400",
    glow: "shadow-emerald-500/10",
  },
  blue: {
    bg: "bg-blue-500/5",
    border: "border-blue-500/30",
    badge: "bg-blue-500/20 text-blue-300 border border-blue-500/30",
    dot: "bg-blue-400",
    text: "text-blue-400",
    glow: "shadow-blue-500/10",
  },
  orange: {
    bg: "bg-orange-500/5",
    border: "border-orange-500/30",
    badge: "bg-orange-500/20 text-orange-300 border border-orange-500/30",
    dot: "bg-orange-400",
    text: "text-orange-400",
    glow: "shadow-orange-500/10",
  },
};

interface Domain {
  name: string;
  icon: string;
  color: string;
  capabilities: string[];
  valueStream: string;
}

export function BMadDomainCard({ domain }: { domain: Domain }) {
  const c = colorMap[domain.color] || colorMap.violet;

  return (
    <div
      className={`rounded-xl border ${c.border} ${c.bg} p-5 shadow-lg ${c.glow} hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5`}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="text-3xl">{domain.icon}</div>
        <div>
          <h3 className={`font-bold text-white text-base`}>{domain.name}</h3>
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${c.badge}`}>
            BMAD Domain
          </span>
        </div>
      </div>

      {/* Value Stream */}
      <div className="mb-4 p-3 rounded-lg bg-black/20 border border-white/5">
        <p className="text-[10px] text-slate-500 mb-1 uppercase font-semibold tracking-wider">
          Value Stream
        </p>
        <p className="text-[11px] text-slate-300 font-mono leading-relaxed">
          {domain.valueStream}
        </p>
      </div>

      {/* Capabilities */}
      <div>
        <p className="text-[10px] text-slate-500 mb-2 uppercase font-semibold tracking-wider">
          Business Capabilities
        </p>
        <div className="flex flex-wrap gap-1.5">
          {domain.capabilities.map((cap) => (
            <div key={cap} className="flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${c.dot} flex-shrink-0`} />
              <span className="text-[11px] text-slate-300">{cap}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
