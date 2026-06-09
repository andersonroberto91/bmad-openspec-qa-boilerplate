import { useState } from "react";
import type { CodeFile } from "../data/boilerplate";

const badgeColors: Record<string, string> = {
  violet: "bg-violet-500/20 text-violet-300 border border-violet-500/30",
  green: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
  blue: "bg-blue-500/20 text-blue-300 border border-blue-500/30",
  orange: "bg-orange-500/20 text-orange-300 border border-orange-500/30",
  yellow: "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30",
  pink: "bg-pink-500/20 text-pink-300 border border-pink-500/30",
  emerald: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
  cyan: "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30",
  indigo: "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",
  slate: "bg-slate-500/20 text-slate-300 border border-slate-500/30",
};

// Minimal syntax highlighting using spans
function highlight(code: string, language: string): string {
  if (language === "markdown") {
    return code
      .replace(/^(#{1,3} .+)$/gm, '<span class="text-yellow-300 font-bold">$1</span>')
      .replace(/^(---[\s\S]*?---)/m, '<span class="text-slate-400">$1</span>')
      .replace(/`([^`]+)`/g, '<span class="text-emerald-300 bg-emerald-900/20 px-1 rounded">$1</span>')
      .replace(/\*\*([^*]+)\*\*/g, '<span class="text-white font-semibold">$1</span>')
      .replace(/^(\s*[-*] .+)$/gm, '<span class="text-blue-300">$1</span>')
      .replace(/(Given|When|Then|And|But|Feature:|Scenario:|Background:|Examples:)/g, '<span class="text-purple-300 font-semibold">$1</span>')
      .replace(/(@\w[\w-]*)/g, '<span class="text-cyan-300">$1</span>')
      .replace(/\|([^|]+)\|/g, (m) => `<span class="text-slate-400">${m}</span>`);
  }

  if (language === "typescript" || language === "json") {
    return code
      .replace(/(\/\*\*[\s\S]*?\*\/)/g, '<span class="text-slate-500">$1</span>')
      .replace(/(\/\/.*$)/gm, '<span class="text-slate-500 italic">$1</span>')
      .replace(/\b(import|export|from|const|let|var|function|class|interface|type|enum|extends|implements|async|await|return|new|this|for|of|if|else|try|catch|throw|void|null|undefined|true|false|abstract|private|public|protected|readonly|static|default)\b/g,
        '<span class="text-violet-300">$1</span>')
      .replace(/\b(string|number|boolean|Promise|Record|Array|Partial|Required)\b/g,
        '<span class="text-blue-300">$1</span>')
      .replace(/'([^'\\]*(\\.[^'\\]*)*)'/g, '<span class="text-emerald-300">\'$1\'</span>')
      .replace(/"([^"\\]*(\\.[^"\\]*)*)"/g, '<span class="text-emerald-300">"$1"</span>')
      .replace(/`([^`]*)`/g, '<span class="text-emerald-300">`$1`</span>')
      .replace(/\b(\d+)\b/g, '<span class="text-orange-300">$1</span>');
  }

  return code;
}

function CodeBlock({ content, language }: { content: string; language: string }) {
  const highlighted = highlight(content, language);
  const highlightedLines = highlighted.split("\n");

  return (
    <div className="relative font-mono text-[12.5px] leading-relaxed">
      <table className="w-full border-collapse">
        <tbody>
          {highlightedLines.map((line, i) => (
            <tr key={i} className="hover:bg-white/[0.02] transition-colors">
              <td className="select-none text-right pr-4 pl-4 text-slate-600 w-10 border-r border-slate-700/40 text-[11px] align-top pt-[1px]">
                {i + 1}
              </td>
              <td
                className="pl-4 pr-4 text-slate-300 whitespace-pre-wrap break-words align-top"
                dangerouslySetInnerHTML={{ __html: line || " " }}
              />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CodeViewer({ files }: { files: CodeFile[] }) {
  const [activeId, setActiveId] = useState(files[0]?.id);
  const [copied, setCopied] = useState(false);

  const activeFile = files.find((f) => f.id === activeId) || files[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(activeFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#0d1117] rounded-xl border border-slate-700/60 overflow-hidden flex flex-col">
      {/* Tab Bar */}
      <div className="flex items-center gap-0 overflow-x-auto border-b border-slate-700/60 bg-slate-900/80">
        {files.map((file) => (
          <button
            key={file.id}
            onClick={() => setActiveId(file.id)}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono whitespace-nowrap border-r border-slate-700/40 transition-all duration-150 ${
              activeId === file.id
                ? "bg-[#0d1117] text-white border-b-2 border-b-violet-500"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
            }`}
          >
            <span>{file.icon}</span>
            <span>{file.title}</span>
            <span
              className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${
                badgeColors[file.badgeColor]
              }`}
            >
              {file.badge}
            </span>
          </button>
        ))}
      </div>

      {/* File Info Bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800/30 border-b border-slate-700/40">
        <div className="flex items-center gap-3">
          <span className="text-slate-500 text-[11px] font-mono">{activeFile.path}</span>
          <span className="text-slate-600 text-[11px]">|</span>
          <span className="text-slate-500 text-[11px]">{activeFile.description}</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-700/50 hover:bg-slate-700 text-slate-300 text-[11px] transition-colors duration-150"
        >
          {copied ? (
            <>
              <span>✓</span>
              <span>Copiado!</span>
            </>
          ) : (
            <>
              <span>⎘</span>
              <span>Copiar</span>
            </>
          )}
        </button>
      </div>

      {/* Code Content */}
      <div className="overflow-auto max-h-[600px] scrollbar-thin scrollbar-track-transparent scrollbar-thumb-slate-700">
        <CodeBlock content={activeFile.content} language={activeFile.language} />
      </div>
    </div>
  );
}
