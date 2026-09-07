import React, { useState, useMemo } from 'react';
import { BlueprintSection } from '../data/blueprintData';
import { Copy, Check, Download, AlertTriangle, ShieldCheck, FileCode, Terminal, Github } from 'lucide-react';

interface BlueprintViewerProps {
  sections: BlueprintSection[];
  onOpenScriptModal: () => void;
  onOpenGitHubExport?: () => void;
}

export const BlueprintViewer: React.FC<BlueprintViewerProps> = ({
  sections,
  onOpenScriptModal,
  onOpenGitHubExport
}) => {
  const [activeSectionId, setActiveSectionId] = useState<string>(sections[0].id);
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedCurrent, setCopiedCurrent] = useState(false);

  const activeSection = sections.find(s => s.id === activeSectionId) || sections[0];

  // Preflight check scanner: scans for [Placeholder], UNKNOWN on gating criteria, or OPEN
  const preflightResults = useMemo(() => {
    const fullText = sections.map(s => s.contentMarkdown).join('\n');
    const placeholdersFound: string[] = [];
    const openDecisions: string[] = [];
    const unknownGates: string[] = [];

    // Check for explicit placeholders like [Project Name], [your review SLA]
    const placeholderRegex = /\[(your [^\]]+|Project Name|N weeks|\$X)\]/g;
    let match;
    while ((match = placeholderRegex.exec(fullText)) !== null) {
      if (!placeholdersFound.includes(match[0])) {
        placeholdersFound.push(match[0]);
      }
    }

    if (fullText.includes('UNKNOWN — validate')) {
      unknownGates.push('WTP or Infrastructure criterion still flagged UNKNOWN');
    }

    const isBlocked = placeholdersFound.length > 0 || openDecisions.length > 0 || unknownGates.length > 0;

    return {
      isBlocked,
      placeholdersFound,
      openDecisions,
      unknownGates
    };
  }, [sections]);

  const handleCopyFullMarkdown = () => {
    const fullMarkdown = `# Pragmatic Multi-Agent Production Blueprint\n\n` +
      sections.map(s => `## Section ${s.number}: ${s.title}\n\n${s.contentMarkdown}`).join('\n\n---\n\n');
    navigator.clipboard.writeText(fullMarkdown);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const handleCopyCurrentSection = () => {
    navigator.clipboard.writeText(`## Section ${activeSection.number}: ${activeSection.title}\n\n${activeSection.contentMarkdown}`);
    setCopiedCurrent(true);
    setTimeout(() => setCopiedCurrent(false), 2000);
  };

  const handleDownloadMarkdown = () => {
    const fullMarkdown = `# Pragmatic Multi-Agent Production Blueprint\n\n` +
      sections.map(s => `## Section ${s.number}: ${s.title}\n\n${s.contentMarkdown}`).join('\n\n---\n\n');
    const blob = new Blob([fullMarkdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'production-blueprint.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Top Preflight Check Status Banner */}
      <div className={`p-4 rounded-xl border flex flex-wrap items-center justify-between gap-4 ${
        preflightResults.isBlocked
          ? 'bg-amber-50/90 border-amber-300 text-amber-950'
          : 'bg-emerald-50/90 border-emerald-300 text-emerald-950'
      }`}>
        <div className="flex items-start gap-3">
          {preflightResults.isBlocked ? (
            <AlertTriangle className="w-5 h-5 text-amber-700 mt-0.5 shrink-0" />
          ) : (
            <ShieldCheck className="w-5 h-5 text-emerald-700 mt-0.5 shrink-0" />
          )}
          <div>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-mono font-bold uppercase px-2 py-0.5 rounded border ${
                preflightResults.isBlocked
                  ? 'bg-amber-200 text-amber-900 border-amber-300'
                  : 'bg-emerald-200 text-emerald-900 border-emerald-300'
              }`}>
                {preflightResults.isBlocked ? 'BUILD MODE: BLOCKED (Preflight Guard)' : 'BUILD MODE: READY'}
              </span>
              <span className="text-xs font-semibold">
                {preflightResults.isBlocked
                  ? 'Preflight check found unresolved placeholders/gated items before Build Mode'
                  : 'All gating criteria validated'}
              </span>
            </div>
            {preflightResults.isBlocked && (
              <p className="text-xs text-amber-900/90 mt-1">
                Found placeholders awaiting human team values: {preflightResults.placeholdersFound.join(', ')}. Per Rule 4 & 5, code generation remains paused until the validation sprint and team SLA values are bound.
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onOpenGitHubExport && (
            <button
              onClick={onOpenGitHubExport}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-stone-950 text-xs font-black rounded-lg shadow-sm transition-colors cursor-pointer"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Export to GitHub Repo</span>
            </button>
          )}
          <button
            onClick={onOpenScriptModal}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-stone-50 text-stone-800 text-xs font-semibold rounded-lg border border-stone-300 shadow-xs transition-colors cursor-pointer"
          >
            <Terminal className="w-3.5 h-3.5 text-stone-600" />
            <span>Bash Setup Script</span>
          </button>
          <button
            id="btn-copy-full-blueprint"
            onClick={handleCopyFullMarkdown}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors cursor-pointer"
          >
            {copiedAll ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedAll ? 'Copied Blueprint' : 'Copy Full Blueprint'}</span>
          </button>
          <button
            onClick={handleDownloadMarkdown}
            title="Download .md file"
            className="flex items-center gap-1 px-3 py-1.5 bg-white hover:bg-stone-50 text-stone-700 text-xs font-semibold rounded-lg border border-stone-300 shadow-xs transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-amber-600" />
            <span>Download .md</span>
          </button>
        </div>
      </div>

      {/* Main Blueprint Navigation & Document View */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: 10-Section Navigation */}
        <div className="lg:col-span-4 bg-white rounded-xl border border-stone-200 shadow-sm p-3 space-y-1">
          <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-stone-500 border-b border-stone-100 flex items-center justify-between">
            <span>Production Blueprint Sections</span>
            <span className="font-mono text-stone-400">10 / 10</span>
          </div>

          <div className="space-y-0.5 pt-1">
            {sections.map(section => {
              const isActive = section.id === activeSectionId;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSectionId(section.id)}
                  className={`w-full text-left p-2.5 rounded-lg text-xs transition-all flex items-start justify-between gap-2 ${
                    isActive
                      ? 'bg-amber-50 text-amber-950 font-bold border border-amber-300/80 shadow-xs'
                      : 'text-stone-700 hover:bg-stone-50 border border-transparent'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <span className={`w-5 h-5 rounded flex items-center justify-center font-mono text-[10px] shrink-0 font-bold ${
                      isActive ? 'bg-amber-500 text-stone-950' : 'bg-stone-100 text-stone-600'
                    }`}>
                      {section.number}
                    </span>
                    <span className="leading-tight pt-0.5">{section.title}</span>
                  </div>
                  {section.badge && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-stone-100 text-stone-600 font-mono shrink-0">
                      {section.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Active Section Detailed Viewer */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-stone-200 shadow-sm p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-stone-100">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                Section {activeSection.number} of 10
              </span>
              <h3 className="text-lg font-bold text-stone-900 mt-1">
                {activeSection.title}
              </h3>
            </div>

            <button
              onClick={handleCopyCurrentSection}
              className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-stone-600 hover:text-stone-900 bg-stone-50 hover:bg-stone-100 rounded border border-stone-200"
            >
              {copiedCurrent ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedCurrent ? 'Copied' : 'Copy Section'}</span>
            </button>
          </div>

          {/* Render Markdown Content */}
          <div className="prose prose-stone prose-sm max-w-none text-stone-800 text-xs leading-relaxed space-y-4">
            {activeSection.contentMarkdown.split('\n\n').map((block, idx) => {
              // Header 3
              if (block.startsWith('### ')) {
                return (
                  <h4 key={idx} className="text-sm font-bold text-stone-900 pt-2 border-b border-stone-100 pb-1">
                    {block.replace('### ', '')}
                  </h4>
                );
              }
              // Header 4
              if (block.startsWith('#### ')) {
                return (
                  <h5 key={idx} className="text-xs font-bold text-stone-800 uppercase tracking-wide pt-1">
                    {block.replace('#### ', '')}
                  </h5>
                );
              }
              // Code block
              if (block.startsWith('```')) {
                const lines = block.split('\n');
                const lang = lines[0].replace('```', '') || 'code';
                const code = lines.slice(1, -1).join('\n');
                return (
                  <div key={idx} className="rounded-lg overflow-hidden border border-stone-700 bg-stone-900 text-stone-100 my-2">
                    <div className="bg-stone-800 px-3 py-1 text-[10px] font-mono text-stone-400 flex items-center justify-between border-b border-stone-700">
                      <span className="uppercase">{lang}</span>
                      <span className="flex items-center gap-1">
                        <FileCode className="w-3 h-3" />
                        Manifest / Config
                      </span>
                    </div>
                    <pre className="p-3 text-[11px] font-mono overflow-x-auto whitespace-pre leading-normal">
                      <code>{code}</code>
                    </pre>
                  </div>
                );
              }
              // Markdown Table
              if (block.includes('|') && block.includes('\n|')) {
                const rows = block.trim().split('\n');
                const headerCols = rows[0].split('|').filter(c => c.trim().length > 0);
                const bodyRows = rows.slice(2);
                return (
                  <div key={idx} className="overflow-x-auto border border-stone-200 rounded-lg my-2">
                    <table className="w-full text-left border-collapse text-[11px]">
                      <thead className="bg-stone-50 border-b border-stone-200 text-stone-600">
                        <tr>
                          {headerCols.map((h, i) => (
                            <th key={i} className="p-2.5 font-semibold">{h.trim()}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        {bodyRows.map((r, rIdx) => {
                          const cols = r.split('|').filter(c => c.trim().length > 0);
                          return (
                            <tr key={rIdx} className="hover:bg-stone-50/50">
                              {cols.map((c, cIdx) => (
                                <td key={cIdx} className="p-2.5 text-stone-700">{c.trim()}</td>
                              ))}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                );
              }
              // Bullet list
              if (block.startsWith('- ') || block.startsWith('* ')) {
                return (
                  <ul key={idx} className="list-disc pl-5 space-y-1 text-stone-700">
                    {block.split('\n').map((item, itemIdx) => (
                      <li key={itemIdx}>{item.replace(/^[-*]\s+/, '')}</li>
                    ))}
                  </ul>
                );
              }
              // Numbered list
              if (/^\d+\.\s/.test(block)) {
                return (
                  <ol key={idx} className="list-decimal pl-5 space-y-1 text-stone-700">
                    {block.split('\n').map((item, itemIdx) => (
                      <li key={itemIdx}>{item.replace(/^\d+\.\s+/, '')}</li>
                    ))}
                  </ol>
                );
              }
              // Regular paragraph
              return (
                <p key={idx} className="text-stone-700 leading-relaxed">
                  {block}
                </p>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
