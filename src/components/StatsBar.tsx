const colorMap: Record<string, string> = {
  blue: "from-blue-500/20 to-blue-600/5 border-blue-500/30 text-blue-300",
  violet: "from-violet-500/20 to-violet-600/5 border-violet-500/30 text-violet-300",
  slate: "from-slate-500/20 to-slate-600/5 border-slate-500/30 text-slate-300",
  green: "from-green-500/20 to-green-600/5 border-green-500/30 text-green-300",
  orange: "from-orange-500/20 to-orange-600/5 border-orange-500/30 text-orange-300",
  cyan: "from-cyan-500/20 to-cyan-600/5 border-cyan-500/30 text-cyan-300",
};

interface Stat {
  label: string;
  value: string;
  icon: string;
  color: string;
}

export function StatsBar({ stats }: { stats: Stat[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`rounded-xl border bg-gradient-to-br ${colorMap[stat.color]} p-4 text-center`}
        >
          <div className="text-2xl mb-1">{stat.icon}</div>
          <div className="text-2xl font-bold text-white mb-0.5">{stat.value}</div>
          <div className="text-[10px] text-slate-400 leading-tight">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
