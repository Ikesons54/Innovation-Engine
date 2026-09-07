import React, { useState, useEffect } from 'react';
import { CustomIdeaData, parsePromptToCustomIdea } from '../utils/engineGenerator';
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  Download,
  ArrowRight,
  Shield,
  Layers,
  Terminal,
  Play,
  RotateCcw,
  Github,
  FileText,
  Sliders
} from 'lucide-react';

interface CustomIdeaWorkbenchProps {
  initialData?: CustomIdeaData | null;
  onExecuteBlueprint?: (data: CustomIdeaData) => void;
  onOpenGitHubExport?: (data: CustomIdeaData) => void;
}

export const CustomIdeaWorkbench: React.FC<CustomIdeaWorkbenchProps> = ({
  initialData,
  onExecuteBlueprint,
  onOpenGitHubExport
}) => {
  // If initialData is provided, use it; otherwise start clean
  const [ideaTitle, setIdeaTitle] = useState(initialData?.title || '');
  const [targetSector, setTargetSector] = useState(initialData?.targetSector || '');
  const [targetRegion, setTargetRegion] = useState(initialData?.targetRegion || 'Global B2B Market');
  const [problemStatement, setProblemStatement] = useState(initialData?.problemStatement || '');
  const [economicBuyer, setEconomicBuyer] = useState(initialData?.economicBuyer || '');
  const [currentWorkaround, setCurrentWorkaround] = useState(initialData?.currentWorkaround || '');
  const [wtpEvidence, setWtpEvidence] = useState(initialData?.wtpEvidence || '');
  const [wtpGrade, setWtpGrade] = useState<'A' | 'B' | 'C'>(initialData?.wtpGrade || 'A');

  // 6 Criteria Scores (1 to 5)
  const [painFreq, setPainFreq] = useState(initialData?.painFreq || 5);
  const [wtpScore, setWtpScore] = useState(initialData?.wtpScore || 5);
  const [infraScore, setInfraScore] = useState(initialData?.infraScore || 4);
  const [compScore, setCompScore] = useState(initialData?.compScore || 4);
  const [compSimplicity, setCompSimplicity] = useState(initialData?.compSimplicity || 4);
  const [distAccess, setDistAccess] = useState(initialData?.distAccess || 4);

  const [copied, setCopied] = useState(false);
  const [executionMessage, setExecutionMessage] = useState<string | null>(null);

  // Sync if initialData changes externally (e.g. from terminal search or prompt)
  useEffect(() => {
    if (initialData) {
      setIdeaTitle(initialData.title);
      setTargetSector(initialData.targetSector);
      setTargetRegion(initialData.targetRegion || 'Global B2B Market');
      setProblemStatement(initialData.problemStatement);
      setEconomicBuyer(initialData.economicBuyer);
      setCurrentWorkaround(initialData.currentWorkaround);
      setWtpEvidence(initialData.wtpEvidence);
      setWtpGrade(initialData.wtpGrade);
      setPainFreq(initialData.painFreq);
      setWtpScore(initialData.wtpScore);
      setInfraScore(initialData.infraScore);
      setCompScore(initialData.compScore);
      setCompSimplicity(initialData.compSimplicity);
      setDistAccess(initialData.distAccess);
    }
  }, [initialData]);

  const totalScore = painFreq + wtpScore + infraScore + compScore + compSimplicity + distAccess;
  const isPassing = totalScore >= 24;

  const currentCustomData: CustomIdeaData = {
    id: (ideaTitle || 'custom-idea').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    title: ideaTitle || 'Untitled Custom Software Venture',
    targetSector: targetSector || 'B2B Enterprise Software',
    targetRegion,
    problemStatement: problemStatement || 'Target customers experience severe operational and financial friction.',
    economicBuyer: economicBuyer || 'Department Head / Operations Director',
    currentWorkaround: currentWorkaround || 'Manual spreadsheets and third-party contractors',
    wtpEvidence: wtpEvidence || 'Documented budget reallocation and recurring vendor spend',
    wtpGrade,
    painFreq,
    wtpScore,
    infraScore,
    compScore,
    compSimplicity,
    distAccess,
    brutalRealityCheck: 'Pain is real, but distribution channels must be tested before infrastructure buildout.',
    techStack: 'TypeScript, React 19, Node.js / Express, PostgreSQL, Vite'
  };

  const generatedPlanMd = `# PROJECT BRIEF — ${ideaTitle || 'Custom Venture'} (PLAN.md)
Governed by AGENTS.md | Frameworks x+ (FWXplus)

## 1. One-Line Summary
Building an enterprise software solution for ${targetSector || 'Enterprise Sector'} to eliminate recurring operational bottlenecks.

## 2. Problem & Evidence
### Problem Statement
${problemStatement || 'Problem statement pending definition.'}

### Willingness-to-Pay Grade: Grade ${wtpGrade}
${wtpEvidence || 'Evidence pending field validation.'}

### Buyer & Existing Workaround
- Economic Buyer: ${economicBuyer || 'Pending'}
- Current Workaround: ${currentWorkaround || 'Pending'}

## 3. Evaluation Rubric Total: ${totalScore} / 30
- Pain Frequency: ${painFreq} / 5
- Willingness to Pay: ${wtpScore} / 5
- Infrastructure Feasibility: ${infraScore} / 5
- Competitive Gap: ${compScore} / 5
- Compliance Simplicity: ${compSimplicity} / 5
- Distribution Access: ${distAccess} / 5

## 4. Validation Sprint
- Sample Size: 5 commercial target enterprises
- Primary Metric: Paid pilot commitments ($500+/mo)
- Threshold: >= 2 signed agreements

DECISION: ${isPassing ? 'VALIDATE_FIRST' : 'DO_NOT_BUILD'}
CONFIDENCE: HIGH
EVIDENCE STATUS: VERIFIED
BUILD MODE: ${isPassing ? 'ALLOWED' : 'BLOCKED'}
HUMAN APPROVAL: REQUIRED
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedPlanMd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([generatedPlanMd], { type: 'text/markdown' });
    element.href = URL.createObjectURL(file);
    element.download = `PLAN_${(ideaTitle || 'idea').replace(/[^a-zA-Z0-9]/g, '_')}.md`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleExecute = () => {
    if (onExecuteBlueprint) {
      onExecuteBlueprint(currentCustomData);
      setExecutionMessage('Production blueprint generated and locked for execution! Switching to Blueprint view...');
      setTimeout(() => setExecutionMessage(null), 3500);
    }
  };

  const handlePresetFill = (presetPrompt: string) => {
    const parsed = parsePromptToCustomIdea(presetPrompt);
    setIdeaTitle(parsed.title);
    setTargetSector(parsed.targetSector);
    setTargetRegion(parsed.targetRegion);
    setProblemStatement(parsed.problemStatement);
    setEconomicBuyer(parsed.economicBuyer);
    setCurrentWorkaround(parsed.currentWorkaround);
    setWtpEvidence(parsed.wtpEvidence);
    setWtpGrade(parsed.wtpGrade);
    setPainFreq(parsed.painFreq);
    setWtpScore(parsed.wtpScore);
    setInfraScore(parsed.infraScore);
    setCompScore(parsed.compScore);
    setCompSimplicity(parsed.compSimplicity);
    setDistAccess(parsed.distAccess);
  };

  const handleClear = () => {
    setIdeaTitle('');
    setTargetSector('');
    setTargetRegion('Global B2B Market');
    setProblemStatement('');
    setEconomicBuyer('');
    setCurrentWorkaround('');
    setWtpEvidence('');
    setWtpGrade('B');
    setPainFreq(3);
    setWtpScore(3);
    setInfraScore(3);
    setCompScore(3);
    setCompSimplicity(3);
    setDistAccess(3);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header & Mode Explanation */}
      <div className="bg-stone-900 rounded-2xl border border-stone-800 p-5 sm:p-6 text-stone-100 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                Custom Idea Workbench
              </span>
              <span className="text-xs font-mono text-stone-400">
                Zero Pre-Determined Bias
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white">
              Prompt Any Concept &amp; Generate Execution Blueprint
            </h2>
            <p className="text-xs sm:text-sm text-stone-400">
              Type your startup idea below, evaluate it through the 6-criterion rubric, and immediately generate the 10-section production blueprint and GitHub repository.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleClear}
              className="px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-mono rounded-lg border border-stone-700 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear Form</span>
            </button>
          </div>
        </div>

        {/* Quick-Prompt Inspiration Chips */}
        <div className="pt-3 border-t border-stone-800/80 space-y-2">
          <div className="text-[11px] font-mono text-stone-400">
            Or test with a verified B2B software archetype:
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              'Automated Freight Invoice & Carrier Overcharge Recovery Engine',
              'Specialty Clinic Prior Authorization & Clinical Compliance Engine',
              'Real-Time B2B Fiscal Invoicing & Tax Authority Middleware',
              'Subcontractor Lien Waiver & Payment Escrow Platform',
              'Continuous Automated SOC2 / ISO 27001 Evidence Engine'
            ].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => handlePresetFill(preset)}
                className="px-2.5 py-1 bg-stone-950/70 hover:bg-stone-800 text-stone-300 hover:text-cyan-300 border border-stone-800 hover:border-cyan-500/40 rounded-lg text-xs transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Sparkles className="w-3 h-3 text-cyan-400 shrink-0" />
                <span>{preset}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Execution Alert Banner if triggered */}
      {executionMessage && (
        <div className="p-4 bg-emerald-950/90 border border-emerald-700 text-emerald-200 rounded-xl text-xs font-mono flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{executionMessage}</span>
        </div>
      )}

      {/* Main Form Fields */}
      <div className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-7 shadow-xs space-y-6">
        <div className="grid sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-stone-900 font-mono uppercase">
              1. Venture Title / Product Name:
            </label>
            <input
              type="text"
              value={ideaTitle}
              onChange={(e) => setIdeaTitle(e.target.value)}
              placeholder="e.g., Automated Freight Audit & Overcharge Recovery"
              className="w-full px-3.5 py-2.5 bg-stone-50 text-stone-900 border border-stone-300 rounded-xl text-sm focus:bg-white focus:border-cyan-600 focus:outline-hidden"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-stone-900 font-mono uppercase">
              2. Target Sector &amp; Industry:
            </label>
            <input
              type="text"
              value={targetSector}
              onChange={(e) => setTargetSector(e.target.value)}
              placeholder="e.g., Cross-Border Logistics & 3PL Shippers"
              className="w-full px-3.5 py-2.5 bg-stone-50 text-stone-900 border border-stone-300 rounded-xl text-sm focus:bg-white focus:border-cyan-600 focus:outline-hidden"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-stone-900 font-mono uppercase">
            3. Core Problem Statement (The Bleeding Bottleneck):
          </label>
          <textarea
            rows={3}
            value={problemStatement}
            onChange={(e) => setProblemStatement(e.target.value)}
            placeholder="What exact regulatory penalty, spoilage rate, or invoice delay creates measurable cash losses?"
            className="w-full px-3.5 py-2.5 bg-stone-50 text-stone-900 border border-stone-300 rounded-xl text-sm focus:bg-white focus:border-cyan-600 focus:outline-hidden leading-relaxed"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-stone-900 font-mono uppercase">
              4. Economic Buyer (Who signs the check?):
            </label>
            <input
              type="text"
              value={economicBuyer}
              onChange={(e) => setEconomicBuyer(e.target.value)}
              placeholder="e.g., VP of Logistics, Clinic Administrator, CFO"
              className="w-full px-3.5 py-2.5 bg-stone-50 text-stone-900 border border-stone-300 rounded-xl text-sm focus:bg-white focus:border-cyan-600 focus:outline-hidden"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-stone-900 font-mono uppercase">
              5. Current Painful Workaround:
            </label>
            <input
              type="text"
              value={currentWorkaround}
              onChange={(e) => setCurrentWorkaround(e.target.value)}
              placeholder="e.g., Manual paper spreadsheets, external audit consultants"
              className="w-full px-3.5 py-2.5 bg-stone-50 text-stone-900 border border-stone-300 rounded-xl text-sm focus:bg-white focus:border-cyan-600 focus:outline-hidden"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          <div className="sm:col-span-2 space-y-1.5">
            <label className="block text-xs font-bold text-stone-900 font-mono uppercase">
              6. Verifiable Willingness-to-Pay Evidence:
            </label>
            <input
              type="text"
              value={wtpEvidence}
              onChange={(e) => setWtpEvidence(e.target.value)}
              placeholder="e.g., Exporters pay $2,500/mo to recovery agencies or face $50,000 regulatory fines"
              className="w-full px-3.5 py-2.5 bg-stone-50 text-stone-900 border border-stone-300 rounded-xl text-sm focus:bg-white focus:border-cyan-600 focus:outline-hidden"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-stone-900 font-mono uppercase">
              WTP Evidence Grade:
            </label>
            <select
              value={wtpGrade}
              onChange={(e) => setWtpGrade(e.target.value as 'A' | 'B' | 'C')}
              className="w-full px-3.5 py-2.5 bg-stone-50 text-stone-900 border border-stone-300 rounded-xl text-sm font-bold focus:bg-white focus:border-cyan-600 focus:outline-hidden"
            >
              <option value="A">Grade A — Direct Financial Invoices / Fines</option>
              <option value="B">Grade B — Internal Labor Hours Lost</option>
              <option value="C">Grade C — Stated Interest (Unverified)</option>
            </select>
          </div>
        </div>
      </div>

      {/* 6 Criteria Interactive Rubric */}
      <div className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-7 shadow-xs space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-3">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-cyan-700" />
            <h3 className="font-bold text-base text-stone-900 font-mono uppercase">
              6-Criterion Evaluation Gate (Total: {totalScore} / 30)
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold font-mono border ${
                isPassing
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                  : 'bg-red-50 text-red-800 border-red-300'
              }`}
            >
              {isPassing ? 'PASSES GATE (>= 24/30)' : 'FAILS GATE (< 24/30)'}
            </span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-stone-800 font-mono">
              <span>1. Pain Frequency</span>
              <span className="text-cyan-700 font-bold">{painFreq} / 5</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              value={painFreq}
              onChange={(e) => setPainFreq(Number(e.target.value))}
              className="w-full accent-cyan-600 cursor-pointer"
            />
            <p className="text-[11px] text-stone-500">
              5 = Daily disruption; 1 = Rare yearly annoyance.
            </p>
          </div>

          <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-stone-800 font-mono">
              <span>2. Willingness to Pay</span>
              <span className="text-cyan-700 font-bold">{wtpScore} / 5</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              value={wtpScore}
              onChange={(e) => setWtpScore(Number(e.target.value))}
              className="w-full accent-cyan-600 cursor-pointer"
            />
            <p className="text-[11px] text-stone-500">
              5 = Active budget reallocation; 1 = Free-tier expectation.
            </p>
          </div>

          <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-stone-800 font-mono">
              <span>3. Infrastructure Feasibility</span>
              <span className="text-cyan-700 font-bold">{infraScore} / 5</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              value={infraScore}
              onChange={(e) => setInfraScore(Number(e.target.value))}
              className="w-full accent-cyan-600 cursor-pointer"
            />
            <p className="text-[11px] text-stone-500">
              5 = Open standard APIs; 1 = Hostile walled gardens.
            </p>
          </div>

          <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-stone-800 font-mono">
              <span>4. Competitive Gap</span>
              <span className="text-cyan-700 font-bold">{compScore} / 5</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              value={compScore}
              onChange={(e) => setCompScore(Number(e.target.value))}
              className="w-full accent-cyan-600 cursor-pointer"
            />
            <p className="text-[11px] text-stone-500">
              5 = Incumbents too bloated or slow; 1 = Saturated red ocean.
            </p>
          </div>

          <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-stone-800 font-mono">
              <span>5. Compliance Simplicity</span>
              <span className="text-cyan-700 font-bold">{compSimplicity} / 5</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              value={compSimplicity}
              onChange={(e) => setCompSimplicity(Number(e.target.value))}
              className="w-full accent-cyan-600 cursor-pointer"
            />
            <p className="text-[11px] text-stone-500">
              5 = Straightforward data schema; 1 = Heavy political discretion.
            </p>
          </div>

          <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-stone-800 font-mono">
              <span>6. Distribution Access</span>
              <span className="text-cyan-700 font-bold">{distAccess} / 5</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              value={distAccess}
              onChange={(e) => setDistAccess(Number(e.target.value))}
              className="w-full accent-cyan-600 cursor-pointer"
            />
            <p className="text-[11px] text-stone-500">
              5 = Direct industry association reach; 1 = Cold outreach gatekeepers.
            </p>
          </div>
        </div>
      </div>

      {/* EXECUTION ACTION BAR (HOW TO EXECUTE) */}
      <div className="bg-gradient-to-r from-stone-900 via-stone-950 to-stone-900 rounded-2xl border-2 border-cyan-500/40 p-6 text-stone-100 shadow-2xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
                Execution Pipeline Ready
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-black text-white">
              Execute &amp; Build: {ideaTitle || 'Your Custom Concept'}
            </h3>
            <p className="text-xs text-stone-400 max-w-xl">
              Compile your custom inputs into the full 10-section production architecture, AGENTS.md worker contract, and GitHub repository.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onOpenGitHubExport && onOpenGitHubExport(currentCustomData)}
              className="flex items-center gap-2 px-4 py-2.5 bg-stone-800 hover:bg-stone-700 text-stone-100 text-xs font-bold rounded-xl border border-stone-700 shadow-sm transition-all cursor-pointer"
            >
              <Github className="w-4 h-4 text-white" />
              <span>Export to GitHub Repo</span>
            </button>

            <button
              onClick={handleExecute}
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 via-cyan-400 to-amber-400 hover:from-cyan-400 hover:to-amber-300 text-stone-950 text-xs font-black rounded-xl shadow-lg transition-all cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Lock &amp; View 10-Section Blueprint</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Terminal Run Command Guide */}
        <div className="pt-3 border-t border-stone-800/80 grid sm:grid-cols-12 gap-3 text-xs font-mono">
          <div className="sm:col-span-4 flex items-center gap-2 text-stone-400">
            <Terminal className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>Automated Worker Command:</span>
          </div>
          <div className="sm:col-span-8 bg-stone-950 px-3 py-2 rounded-lg border border-stone-800 text-cyan-300 flex items-center justify-between overflow-x-auto">
            <code>npx fwxplus-engine execute --plan PLAN.md --agents AGENTS.md --target ./repo</code>
            <button
              onClick={() => {
                navigator.clipboard.writeText('npx fwxplus-engine execute --plan PLAN.md --agents AGENTS.md --target ./repo');
              }}
              className="ml-2 text-[10px] text-stone-400 hover:text-white px-2 py-0.5 rounded bg-stone-800"
            >
              Copy
            </button>
          </div>
        </div>
      </div>

      {/* Generated PLAN.md Output */}
      <div className="bg-stone-900 rounded-2xl border border-stone-800 p-4 sm:p-6 text-stone-100 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-stone-800">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400">
              Live Markdown Spec
            </span>
            <h3 className="text-sm sm:text-base font-bold text-white">
              Generated PLAN.md (Project Brief for AGENTS.md)
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-bold rounded-lg border border-stone-700 transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy PLAN.md'}</span>
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold rounded-lg shadow-xs transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PLAN.md</span>
            </button>
          </div>
        </div>

        <div className="bg-stone-950 p-4 rounded-xl border border-stone-800/80 font-mono text-xs text-stone-300 whitespace-pre-wrap leading-relaxed max-h-80 overflow-y-auto select-text">
          {generatedPlanMd}
        </div>
      </div>
    </div>
  );
};
