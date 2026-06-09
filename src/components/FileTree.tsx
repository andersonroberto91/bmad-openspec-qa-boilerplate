import { useState } from "react";
import type { FileNode } from "../data/boilerplate";

const badgeColors: Record<string, string> = {
  violet: "bg-violet-100 text-violet-700 border border-violet-200",
  green: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  blue: "bg-blue-100 text-blue-700 border border-blue-200",
  orange: "bg-orange-100 text-orange-700 border border-orange-200",
  yellow: "bg-yellow-100 text-yellow-700 border border-yellow-200",
  pink: "bg-pink-100 text-pink-700 border border-pink-200",
  emerald: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  cyan: "bg-cyan-100 text-cyan-700 border border-cyan-200",
  indigo: "bg-indigo-100 text-indigo-700 border border-indigo-200",
  slate: "bg-slate-100 text-slate-600 border border-slate-200",
};

function TreeNode({ node, depth = 0 }: { node: FileNode; depth?: number }) {
  const [open, setOpen] = useState(depth < 2);

  const isFolder = node.type === "folder";
  const indent = depth * 16;

  return (
    <div>
      <div
        className={`flex items-center gap-2 py-[3px] px-2 rounded-md cursor-pointer group
          hover:bg-slate-800/60 transition-colors duration-100`}
        style={{ paddingLeft: `${8 + indent}px` }}
        onClick={() => isFolder && setOpen((v) => !v)}
      >
        {isFolder ? (
          <span className="text-slate-400 text-xs w-3 select-none">
            {open ? "▾" : "▸"}
          </span>
        ) : (
          <span className="w-3" />
        )}
        <span className="text-base leading-none">{node.icon}</span>
        <span
          className={`text-sm font-mono ${
            isFolder
              ? "text-slate-200 font-semibold"
              : "text-slate-300"
          }`}
        >
          {node.name}
        </span>
        {node.badge && (
          <span
            className={`ml-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${
              badgeColors[node.badgeColor || "slate"]
            }`}
          >
            {node.badge}
          </span>
        )}
        {node.description && (
          <span className="ml-2 text-[11px] text-slate-500 hidden group-hover:inline truncate max-w-[200px]">
            — {node.description}
          </span>
        )}
      </div>
      {isFolder && open && node.children && (
        <div>
          {node.children.map((child, i) => (
            <TreeNode key={i} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export function FileTree({ nodes }: { nodes: FileNode[] }) {
  return (
    <div className="bg-[#0d1117] rounded-xl border border-slate-700/60 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-700/60 bg-slate-800/50">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500/80" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <span className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <span className="text-slate-400 text-xs font-mono ml-2">
          qa-intelligence-hub — Project Structure
        </span>
      </div>
      <div className="p-3 max-h-[600px] overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-slate-700">
        {nodes.map((node, i) => (
          <TreeNode key={i} node={node} depth={0} />
        ))}
      </div>
    </div>
  );
}
