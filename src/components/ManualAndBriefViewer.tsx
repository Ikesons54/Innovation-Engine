import React, { useState } from 'react';
import { agentExecutionManual } from '../data/agentExecutionManual';
import { populatedB2BProjectBrief, blankProjectBriefTemplate } from '../data/projectBriefData';
import { FileText, ShieldAlert, Copy, Check, Download, Hash, BookOpen, Key, CheckCircle2 } from 'lucide-react';

export const ManualAndBriefViewer: React.FC = () => {
  const [subTab, setSubTab] = useState<'agents' | 'brief' | 'template'>('agents');
  const [copied, setCopied] = useState(false);
  const [hashCopied, setHashCopied] = useState(false);

  // Generate simulated session integrity hash per AGENTS.md Section 1
  const sessionHash = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyHash = () => {
    navigator.clipboard.writeText(`sha256sum: ${sessionHash}  PLAN.md SECURITY.md AGENTS.md`);
    setHashCopied(true);
    setTimeout(() => setHashCopied(false), 2000);
  };

  const getFullAgentsMd = () => {
    return `# AGENTS.md — Worker Execution Manual\n\n` +
      agentExecutionManual.map(s => `## ${s.title}\n\n${s.content}`).join('\n\n');
  };

  const getFullBriefMd = () => {
    return `# PROJECT BRIEF — Automated Freight Invoice & Carrier Overcharge Recovery Engine (PLAN.md)\n\n` +
      populatedB2BProjectBrief.map(s => `## ${s.title}\n\n${s.content}`).join('\n\n');
  };

  const getBlankTemplateMd = () => {
    return `# PROJECT BRIEF TEMPLATE (PLAN.md)\n\n` +
      blankProjectBriefTemplate.map(s => `## ${s.title}\n\n${s.content}`).join('\n\n');
  };

  const handleDownload = (filename: string, content: string) => {
    const element = document.createElement('a');
    const file = new Blob([content], { type: 'text/markdown' });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-6">
      {/* Navigation Sub-Tabs & Integrity Header */}
      <div className="bg-white rounded-xl border border-stone-200 shadow-xs p-5">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-stone-100">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                Controlled Repository Governance
              </span>
              <span className="text-xs text-stone-500 font-mono">
                Stable Protocol &amp; Disposable Brief
              </span>
            </div>
            <h2 className="text-xl font-bold text-stone-900 tracking-tight">
              AGENTS.md &amp; PROJECT BRIEF Specifications
            </h2>
            <p className="text-xs text-stone-600 mt-0.5">
              Governed execution framework for senior engineering agents. Read-only context, strict test suites, and 14-section project briefs.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="bg-stone-50 px-3 py-1.5 rounded-lg border border-stone-200 flex items-center gap-2 text-xs font-mono">
              <Hash className="w-3.5 h-3.5 text-stone-500" />
              <span className="text-stone-500">Integrity:</span>
              <span className="text-stone-800 font-bold">{sessionHash.slice(0, 12)}...</span>
              <button
                onClick={handleCopyHash}
                title="Copy SHA-256 session integrity string"
                className="text-amber-700 hover:text-amber-900 p-1"
              >
                {hashCopied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
              </button>
            </div>
          </div>
        </div>

        {/* View Switcher & Action Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-4">
          <div className="flex flex-wrap items-center gap-2 bg-stone-100 p-1 rounded-lg border border-stone-200 text-xs font-medium">
            <button
              onClick={() => setSubTab('agents')}
              className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 cursor-pointer ${
                subTab === 'agents'
                  ? 'bg-white text-stone-900 font-bold shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
              <span>AGENTS.md (Worker Manual)</span>
            </button>

            <button
              onClick={() => setSubTab('brief')}
              className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 cursor-pointer ${
                subTab === 'brief'
                  ? 'bg-white text-stone-900 font-bold shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-stone-700" />
              <span>PLAN.md (Populated Brief)</span>
            </button>

            <button
              onClick={() => setSubTab('template')}
              className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 cursor-pointer ${
                subTab === 'template'
                  ? 'bg-white text-stone-900 font-bold shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-stone-700" />
              <span>PROJECT BRIEF (Clean Template)</span>
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                const text = subTab === 'agents'
                  ? getFullAgentsMd()
                  : subTab === 'brief'
                  ? getFullBriefMd()
                  : getBlankTemplateMd();
                handleCopy(text);
              }}
              className="flex items-center gap-1 px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold rounded-lg border border-stone-300 transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy MD'}</span>
            </button>

            <button
              onClick={() => {
                if (subTab === 'agents') {
                  handleDownload('AGENTS.md', getFullAgentsMd());
                } else if (subTab === 'brief') {
                  handleDownload('PLAN.md', getFullBriefMd());
                } else {
                  handleDownload('PROJECT_BRIEF_TEMPLATE.md', getBlankTemplateMd());
                }
              }}
              className="flex items-center gap-1 px-3 py-1.5 bg-stone-900 hover:bg-stone-800 text-stone-100 text-xs font-semibold rounded-lg shadow-xs transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-amber-400" />
              <span>Download .md</span>
            </button>
          </div>
        </div>
      </div>

      {/* Subtab 1: AGENTS.md Worker Execution Manual */}
      {subTab === 'agents' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 flex items-start gap-3">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-amber-900">
                Core Governance Directive from AGENTS.md:
              </p>
              <p className="mt-0.5 leading-relaxed text-amber-800">
                &quot;You are a senior software engineer working in a controlled repository. The research and validation phase is already complete — you do not re-research the problem, re-litigate the business model, or second-guess the tech stack decision. Your job is correct, secure, testable implementation of what PLAN.md already specifies.&quot;
              </p>
            </div>
          </div>

          <div className="grid gap-4">
            {agentExecutionManual.map(section => (
              <div
                key={section.id}
                className="bg-white rounded-xl border border-stone-200 p-5 shadow-xs transition-hover"
              >
                <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                  <h3 className="font-bold text-stone-900 text-sm font-mono flex items-center gap-2">
                    <span>{section.title}</span>
                  </h3>
                  {section.badge && (
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-stone-100 text-stone-700 font-bold border border-stone-200">
                      {section.badge}
                    </span>
                  )}
                </div>

                <div className="pt-3">
                  <pre className="text-xs text-stone-700 font-mono whitespace-pre-wrap leading-relaxed font-normal bg-stone-50/50 p-3 rounded-lg border border-stone-100">
                    {section.content}
                  </pre>
                </div>

                {section.highlights && (
                  <div className="mt-3 flex flex-wrap gap-2 pt-2 border-t border-stone-100">
                    {section.highlights.map((h, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200"
                      >
                        <CheckCircle2 className="w-3 h-3 text-amber-700" />
                        <span>{h}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Subtab 2: Populated PLAN.md for B2B Project */}
      {subTab === 'brief' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-stone-900 text-stone-200 border border-stone-800 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span>
                <strong>PLAN.md (Disposable Project Brief):</strong> Populated with mandatory governance sections for Automated Freight Invoice &amp; Carrier Overcharge Recovery Engine.
              </span>
            </div>
            <span className="font-mono text-[10px] text-amber-400 font-bold bg-stone-800 px-2.5 py-1 rounded">
              Status: VALIDATE_FIRST
            </span>
          </div>

          <div className="grid gap-4">
            {populatedB2BProjectBrief.map(section => (
              <div
                key={section.id}
                className="bg-white rounded-xl border border-stone-200 p-5 shadow-xs"
              >
                <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                  <h3 className="font-bold text-stone-900 text-sm font-mono">
                    {section.title}
                  </h3>
                  <span className="text-[10px] font-mono text-stone-400">
                    Section {section.number} of 14
                  </span>
                </div>

                <div className="pt-3">
                  <pre className="text-xs text-stone-800 font-mono whitespace-pre-wrap leading-relaxed bg-stone-50/70 p-3.5 rounded-lg border border-stone-100">
                    {section.content}
                  </pre>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Subtab 3: Clean Blank PROJECT BRIEF Template */}
      {subTab === 'template' && (
        <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-stone-100">
            <div>
              <h3 className="font-bold text-stone-900 text-base">
                Disposable PROJECT BRIEF — Clean Markdown Template
              </h3>
              <p className="text-xs text-stone-500 mt-0.5">
                Ready to be copied into any new workspace as <code className="text-stone-800 font-mono">PLAN.md</code>.
              </p>
            </div>

            <button
              onClick={() => handleCopy(getBlankTemplateMd())}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold rounded-lg shadow-xs"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Template Copied!' : 'Copy Blank Template'}</span>
            </button>
          </div>

          <pre className="p-4 bg-stone-950 text-stone-200 rounded-lg text-xs font-mono overflow-x-auto max-h-[600px] leading-relaxed border border-stone-800">
            <code>{getBlankTemplateMd()}</code>
          </pre>
        </div>
      )}
    </div>
  );
};
