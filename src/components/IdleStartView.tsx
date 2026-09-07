import React, { useState } from 'react';
import { FrameworksXPlusLogo } from './FrameworksXPlusLogo';
import {
  Play,
  Sparkles,
  Terminal,
  ShieldAlert,
  ArrowRight,
  BookOpen,
  Layers,
  CheckCircle2,
  Globe2,
  Cpu,
  Truck,
  Building2,
  FileCheck2,
  ShieldCheck,
  Search,
  Filter,
  Film
} from 'lucide-react';

interface IdleStartViewProps {
  onStart: (customTopic?: string, category?: string) => void;
  isScanning: boolean;
  onWatchIntro?: () => void;
}

export const IdleStartView: React.FC<IdleStartViewProps> = ({
  onStart,
  isScanning,
  onWatchIntro
}) => {
  const [commandInput, setCommandInput] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSectorFilter, setSelectedSectorFilter] = useState<string | null>(null);

  // Global B2B software verticals (neutral & diverse)
  const categories = [
    { id: 'all', name: 'All Verticals', icon: Globe2 },
    { id: 'trade-export', name: 'Cross-Border Logistics & Freight', icon: Truck, count: '14 Markets' },
    { id: 'healthcare', name: 'Healthcare & Clinical Compliance', icon: FileCheck2, count: '9 Markets' },
    { id: 'fintech-tax', name: 'B2B Fiscal Invoicing & FinTech', icon: Cpu, count: '11 Markets' },
    { id: 'construction', name: 'Construction & Escrow Payments', icon: Building2, count: '7 Markets' }
  ];

  // Diverse global B2B opportunities (Clean & neutral)
  const sectorPresets = [
    {
      id: 'freight-audit',
      category: 'trade-export',
      sector: 'Cross-Border Freight & 3PL',
      geo: 'North America & Europe Intermodal',
      name: 'Automated Freight Invoice & Carrier Overcharge Recovery',
      bottleneck: 'Shippers bleed 4-9% in invoice discrepancies and demurrage charges due to manual paper BOL matching.',
      wtpGrade: 'Grade A WTP',
      score: '28 / 30 Passed'
    },
    {
      id: 'prior-auth',
      category: 'healthcare',
      sector: 'Specialty Healthcare Practice',
      geo: 'US Payer & Clinic Clearinghouses',
      name: 'Real-Time Prior Authorization & Clinical Policy Engine',
      bottleneck: 'Specialty clinics lose 18-24% in denied claims and 20+ hours weekly on hold with insurance companies.',
      wtpGrade: 'Grade A WTP',
      score: '27 / 30 Passed'
    },
    {
      id: 'fiscal-invoicing',
      category: 'fintech-tax',
      sector: 'Tax Authority ERP Middleware',
      geo: 'Global Regulatory Jurisdictions',
      name: 'Real-Time B2B Fiscal Invoicing & Tax ERP Middleware',
      bottleneck: 'Mandatory government real-time digital signing causes warehouse dispatch locks during portal latency.',
      wtpGrade: 'Grade A WTP',
      score: '26 / 30 Passed'
    },
    {
      id: 'lien-waiver',
      category: 'construction',
      sector: 'Construction Tech & Risk',
      geo: 'Commercial General Contractors',
      name: 'Subcontractor Lien Waiver & Payment Escrow Platform',
      bottleneck: 'General contractors face severe mechanics lien liabilities and payment delays across multi-tier trade tiers.',
      wtpGrade: 'Grade A WTP',
      score: '26 / 30 Passed'
    }
  ];

  const filteredPresets = selectedCategory === 'all'
    ? sectorPresets
    : sectorPresets.filter(p => p.category === selectedCategory);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = commandInput.trim();
    if (clean.length > 0) {
      onStart(clean, selectedSectorFilter || undefined);
    } else {
      // Default: start with prompt mode
      onStart('Automated Freight Invoice & Carrier Overcharge Recovery Engine', selectedSectorFilter || undefined);
    }
  };

  const handleSelectSector = (sector: typeof sectorPresets[0]) => {
    setSelectedSectorFilter(sector.name);
    setCommandInput(sector.name);
    onStart(sector.name, sector.category);
  };

  return (
    <div className="max-w-4xl mx-auto py-6 sm:py-10 px-4 space-y-8 animate-fadeIn">
      {/* Brand Hero & Introduction */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center p-3 sm:p-4 bg-stone-950 rounded-2xl border border-stone-800 shadow-2xl mb-1">
          <FrameworksXPlusLogo size={56} showText={true} theme="dark" />
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-900 text-xs font-mono font-bold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
            FWXplus • Frameworks x+
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-stone-900 tracking-tight">
            Innovation Engine
          </h1>
          <p className="text-sm sm:text-base text-stone-600 max-w-xl mx-auto font-medium">
            Analyze. Structure. Execute.
          </p>
        </div>

        <p className="text-xs sm:text-sm text-stone-600 max-w-2xl mx-auto leading-relaxed">
          Prompt any B2B startup concept or enterprise problem below. The engine audits willingness-to-pay, enforces multi-agent governance, and outputs ready-to-run GitHub repositories.
        </p>

        {/* Watch Brand Intro Button */}
        {onWatchIntro && (
          <div className="pt-1">
            <button
              onClick={onWatchIntro}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-cyan-300 text-xs font-mono border border-stone-800 transition-all cursor-pointer shadow-xs"
            >
              <Film className="w-3.5 h-3.5 text-cyan-400" />
              <span>Watch Brand Intro Animation (3D Wireframe Disassembly)</span>
            </button>
          </div>
        )}
      </div>

      {/* Terminal Command Prompt Box */}
      <div className="bg-stone-900 rounded-2xl border border-stone-800 shadow-2xl overflow-hidden">
        <div className="bg-stone-950 px-5 py-3 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
            </div>
            <span className="text-xs font-mono text-stone-400 ml-2 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              <span>bash — prompt-first-engine-v5.1.4</span>
            </span>
          </div>
          <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider">
            Ready for Prompt
          </span>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-7 space-y-6">
          <div className="space-y-2">
            <label htmlFor="terminal-command-input" className="block text-xs font-mono text-stone-300 font-semibold">
              Enter your B2B startup idea or problem statement:
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-4 font-mono text-cyan-400 text-sm font-bold select-none">
                $
              </span>
              <input
                id="terminal-command-input"
                type="text"
                value={commandInput}
                onChange={e => setCommandInput(e.target.value)}
                placeholder="e.g., Automated freight invoice auditing AI for 3PL logistics..."
                className="w-full pl-8 pr-32 py-3.5 bg-stone-950 text-cyan-300 placeholder-stone-600 font-mono text-xs sm:text-sm rounded-xl border border-stone-700 focus:border-cyan-400 focus:outline-hidden focus:ring-2 focus:ring-cyan-500/20"
                autoComplete="off"
              />
              <button
                type="submit"
                disabled={isScanning}
                className="absolute right-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-stone-950 font-black font-mono text-xs rounded-lg shadow-md transition-all flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
              >
                {isScanning ? (
                  <>
                    <span className="w-3 h-3 border-2 border-stone-950 border-t-transparent rounded-full animate-spin"></span>
                    <span>Auditing...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 fill-current" />
                    <span>Run Engine</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-[11px] text-stone-500 font-mono">
              * The engine independently analyzes whatever prompt you enter into the 6-criterion rubric, auto-filling the custom audit workbench.
            </p>
          </div>

          {/* Sectors & Categories Browsing */}
          <div className="space-y-3 pt-3 border-t border-stone-800">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-xs font-mono text-stone-300 font-semibold uppercase tracking-wider">
                  Browse Verified B2B Verticals:
                </span>
              </div>
              <span className="text-[10px] font-mono text-stone-500">
                Click any sector to evaluate instantly
              </span>
            </div>

            {/* Category Filter Chips */}
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => {
                const Icon = cat.icon;
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer border ${
                      isSelected
                        ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300 font-semibold'
                        : 'bg-stone-950/60 border-stone-800 text-stone-400 hover:text-stone-200 hover:border-stone-700'
                    }`}
                  >
                    <Icon className="w-3 h-3" />
                    <span>{cat.name}</span>
                    {cat.count && (
                      <span className="text-[10px] opacity-70 ml-0.5 font-mono">
                        ({cat.count})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Sector Opportunities Grid */}
            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              {filteredPresets.map(p => {
                const isSelected = selectedSectorFilter === p.name;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleSelectSector(p)}
                    className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-stone-800 border-cyan-400/80 text-white shadow-sm ring-1 ring-cyan-500/30'
                        : 'bg-stone-950/60 border-stone-800 text-stone-400 hover:border-stone-700 hover:text-stone-200'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-mono mb-1.5">
                        <span className="text-stone-400 bg-stone-900 px-2 py-0.5 rounded border border-stone-800">
                          {p.sector}
                        </span>
                        <span className="text-cyan-400 font-bold">
                          {p.score}
                        </span>
                      </div>
                      <div className="text-xs font-bold text-stone-100 line-clamp-1 mb-1">
                        {p.name}
                      </div>
                      <div className="text-[11px] text-stone-400 line-clamp-2 leading-relaxed">
                        {p.bottleneck}
                      </div>
                    </div>

                    <div className="mt-2.5 pt-2 border-t border-stone-800/80 flex items-center justify-between text-[10px]">
                      <span className="text-stone-500 font-mono">{p.geo}</span>
                      <span className="text-amber-400 font-mono font-bold">{p.wtpGrade}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Launch Action Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 border-t border-stone-800">
            <div className="text-xs text-stone-400 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>Prompt evaluates across 6 criteria: Willingness-to-pay, Pain, Feasibility, Competition.</span>
            </div>

            <button
              type="submit"
              disabled={isScanning}
              className="w-full sm:w-auto px-5 py-2.5 bg-cyan-400 hover:bg-cyan-300 text-stone-950 font-black font-mono text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 fill-current" />
              <span>Audit Prompt &amp; Lock Blueprint</span>
            </button>
          </div>
        </form>
      </div>

      {/* 3 Steps Overview */}
      <div className="grid sm:grid-cols-3 gap-4 pt-2">
        <div className="p-4 rounded-xl bg-white border border-stone-200 shadow-xs space-y-2">
          <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-800 font-mono font-bold flex items-center justify-center text-xs border border-amber-200">
            01
          </div>
          <h4 className="font-bold text-sm text-stone-900">1. Evidence First</h4>
          <p className="text-xs text-stone-600 leading-relaxed">
            Every candidate must cite actual compliance mandates, existing invoice spend, or regulatory rejections.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white border border-stone-200 shadow-xs space-y-2">
          <div className="w-8 h-8 rounded-lg bg-stone-100 text-stone-800 font-mono font-bold flex items-center justify-center text-xs border border-stone-200">
            02
          </div>
          <h4 className="font-bold text-sm text-stone-900">2. Gatekeeper Rubric</h4>
          <p className="text-xs text-stone-600 leading-relaxed">
            Pain frequency, willingness to pay, and infrastructure feasibility must score &gt;= 24/30 or the idea is rejected.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white border border-stone-200 shadow-xs space-y-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-800 font-mono font-bold flex items-center justify-center text-xs border border-emerald-200">
            03
          </div>
          <h4 className="font-bold text-sm text-stone-900">3. GitHub Repo Export</h4>
          <p className="text-xs text-stone-600 leading-relaxed">
            Generates 10-section architectures, AGENTS.md worker manuals, and 1-click GitHub repository .ZIP downloads.
          </p>
        </div>
      </div>
    </div>
  );
};
