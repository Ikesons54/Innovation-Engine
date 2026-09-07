import React from 'react';
import {
  Menu,
  Shield,
  AlertTriangle,
  Play,
  RotateCcw,
  CheckCircle2,
  DollarSign,
  Activity,
  FileText,
  BookOpen,
  Sliders,
  Sparkles,
  Film,
  Github
} from 'lucide-react';
import { FrameworksXPlusLogo } from './FrameworksXPlusLogo';

interface HeaderProps {
  onStartEngine: () => void;
  onResetEngine: () => void;
  onWatchIntro?: () => void;
  onOpenGitHubExport?: () => void;
  engineStarted: boolean;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onToggleSidebar: () => void;
  budgetSpent: number;
  budgetCapped: number;
  agentCalls: number;
  maxAgentCalls: number;
  isScanning: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onStartEngine,
  onResetEngine,
  onWatchIntro,
  onOpenGitHubExport,
  engineStarted,
  activeTab,
  setActiveTab,
  onToggleSidebar,
  budgetSpent,
  budgetCapped,
  agentCalls,
  maxAgentCalls,
  isScanning
}) => {
  const spendPercent = Math.min(100, Math.round((budgetSpent / budgetCapped) * 100));
  const isWarning = spendPercent >= 80 && spendPercent < 100;
  const isHalted = spendPercent >= 100;

  return (
    <header className="border-b border-stone-200 bg-stone-900 text-stone-100 sticky top-0 z-30 shadow-sm">
      {/* Operating Mode Notice Banner */}
      <div className="bg-amber-950/90 border-b border-amber-800/60 px-4 py-1.5 text-xs flex flex-wrap items-center justify-between gap-2 text-amber-200">
        <div className="flex items-center gap-2 font-medium">
          <Shield className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>
            <strong className="text-amber-300 font-semibold">FWXplus GOVERNANCE:</strong> AGENTS.md &amp; PLAN.md active. Autonomous deploy, spend, &amp; external mutations strictly blocked.
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs text-amber-300/80 font-mono">
          <span className="hidden sm:inline">Trust Hierarchy: Tier 1 &gt; Tier 2 (Human) &gt; Tier 3 (Spec)</span>
          <span className="bg-amber-900/80 px-2 py-0.5 rounded text-amber-200 border border-amber-700/50 text-[10px] font-bold">
            Anti-Hype Active
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2.5 flex items-center justify-between gap-3">
        {/* Left: Hamburger & Brand */}
        <div className="flex items-center gap-3">
          {/* Hamburger toggle button */}
          <button
            id="sidebar-toggle-btn"
            onClick={onToggleSidebar}
            className="p-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white border border-stone-700 transition-colors flex items-center gap-1.5 cursor-pointer"
            aria-label="Toggle Navigation Menu"
            title="Open side menu"
          >
            <Menu className="w-5 h-5 text-amber-400" />
            <span className="text-xs font-mono font-bold hidden md:inline">Menu</span>
          </button>

          {/* Logo & Title */}
          <div className="flex items-center gap-2.5">
            <FrameworksXPlusLogo size={36} />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm sm:text-base font-black tracking-tight text-white flex items-center gap-1">
                  <span>INNOVATION</span>
                  <span className="text-cyan-400">ENGINE</span>
                </h1>
                <span className="text-[10px] font-mono uppercase px-1.5 py-0.2 bg-cyan-500/15 text-cyan-300 rounded border border-cyan-500/30 hidden sm:inline">
                  FWXplus
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-stone-400 font-medium truncate max-w-[200px] sm:max-w-xs">
                Analyze. Structure. Execute.
              </p>
            </div>
          </div>
        </div>

        {/* Center/Right: Telemetry (Budget & Calls) */}
        <div className="hidden lg:flex items-center gap-4 bg-stone-800/80 px-3 py-1.5 rounded-lg border border-stone-700/80 text-xs">
          <div>
            <div className="flex justify-between items-center text-[10px] text-stone-400 mb-1 font-mono gap-3">
              <span className="flex items-center gap-1">
                <DollarSign className="w-3 h-3 text-emerald-400" />
                Budget: ${budgetSpent.toFixed(2)} / ${budgetCapped.toFixed(2)}
              </span>
              <span>Calls: {agentCalls}/{maxAgentCalls}</span>
            </div>
            <div className="w-36 bg-stone-700 h-1.5 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  isHalted ? 'bg-red-500' : isWarning ? 'bg-amber-400' : 'bg-emerald-400'
                }`}
                style={{ width: `${spendPercent}%` }}
              />
            </div>
          </div>
          {isHalted ? (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-800 flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" /> STOP
            </span>
          ) : isWarning ? (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800 flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" /> PAUSE
            </span>
          ) : (
            <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 font-mono">
              OK
            </span>
          )}
        </div>

        {/* Action Trigger */}
        <div className="flex items-center gap-2">
          {onWatchIntro && (
            <button
              onClick={onWatchIntro}
              className="flex items-center gap-1.5 px-2.5 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-cyan-300 text-xs font-mono rounded-lg border border-stone-700 transition-colors cursor-pointer"
              title="Watch 3D Brand Intro Animation"
            >
              <Film className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden xl:inline">Intro</span>
            </button>
          )}

          {onOpenGitHubExport && (
            <button
              onClick={onOpenGitHubExport}
              className="flex items-center gap-1.5 px-2.5 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-mono rounded-lg border border-stone-700 transition-colors cursor-pointer"
              title="Export Full Repository to GitHub"
            >
              <Github className="w-3.5 h-3.5 text-white" />
              <span className="hidden sm:inline">GitHub Export</span>
            </button>
          )}

          {engineStarted ? (
            <button
              id="btn-reset-engine"
              onClick={onResetEngine}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-mono rounded-lg border border-stone-700 transition-colors cursor-pointer"
              title="Reset to blank state"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset Blank</span>
            </button>
          ) : null}

          <button
            id="btn-start-innovation-engine"
            onClick={onStartEngine}
            disabled={isScanning}
            className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 text-stone-950 font-black text-xs rounded-xl shadow-md transition-all duration-150 disabled:opacity-50 cursor-pointer ${
              engineStarted
                ? 'bg-amber-500 hover:bg-amber-400 text-stone-950'
                : 'bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 animate-pulse'
            }`}
          >
            {isScanning ? (
              <>
                <span className="w-3.5 h-3.5 border-2 border-stone-950 border-t-transparent rounded-full animate-spin"></span>
                <span>Scanning...</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{engineStarted ? 'RE-SCAN' : 'START INNOVATION ENGINE'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Horizontal Navigation Tabs (Scrollable on small screens) */}
      <div className="max-w-7xl mx-auto px-2 sm:px-4 flex gap-1 border-t border-stone-800 text-xs font-medium overflow-x-auto no-scrollbar">
        <button
          id="nav-scanner"
          onClick={() => setActiveTab('scanner')}
          className={`py-2 px-3 border-b-2 flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'scanner'
              ? 'border-amber-400 text-amber-300 bg-stone-800/40 font-semibold'
              : 'border-transparent text-stone-400 hover:text-stone-200'
          }`}
        >
          <Activity className="w-3.5 h-3.5" />
          <span>1. Discovery &amp; Candidates</span>
        </button>

        <button
          id="nav-blueprint"
          onClick={() => setActiveTab('blueprint')}
          className={`py-2 px-3 border-b-2 flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'blueprint'
              ? 'border-amber-400 text-amber-300 bg-stone-800/40 font-semibold'
              : 'border-transparent text-stone-400 hover:text-stone-200'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>2. Blueprint</span>
        </button>

        <button
          id="nav-gatekeeper"
          onClick={() => setActiveTab('gatekeeper')}
          className={`py-2 px-3 border-b-2 flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'gatekeeper'
              ? 'border-amber-400 text-amber-300 bg-stone-800/40 font-semibold'
              : 'border-transparent text-stone-400 hover:text-stone-200'
          }`}
        >
          <Shield className="w-3.5 h-3.5" />
          <span>3. Gatekeeper Loop</span>
        </button>

        <button
          id="nav-readiness"
          onClick={() => setActiveTab('readiness')}
          className={`py-2 px-3 border-b-2 flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'readiness'
              ? 'border-amber-400 text-amber-300 bg-stone-800/40 font-semibold'
              : 'border-transparent text-stone-400 hover:text-stone-200'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>4. Readiness Gate</span>
        </button>

        <button
          id="nav-manuals"
          onClick={() => setActiveTab('manuals')}
          className={`py-2 px-3 border-b-2 flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'manuals'
              ? 'border-amber-400 text-amber-300 bg-stone-800/40 font-semibold'
              : 'border-transparent text-stone-400 hover:text-stone-200'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>5. AGENTS.md &amp; PLAN.md</span>
        </button>

        <button
          id="nav-custom"
          onClick={() => setActiveTab('custom')}
          className={`py-2 px-3 border-b-2 flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'custom'
              ? 'border-amber-400 text-amber-300 bg-stone-800/40 font-semibold'
              : 'border-transparent text-stone-400 hover:text-stone-200'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>Audit Custom Idea</span>
        </button>
      </div>
    </header>
  );
};
