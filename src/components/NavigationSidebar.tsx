import React from 'react';
import { FrameworksXPlusLogo } from './FrameworksXPlusLogo';
import {
  X,
  Play,
  RotateCcw,
  Sparkles,
  Search,
  FileCode2,
  GitPullRequest,
  CheckCircle2,
  BookOpen,
  Sliders,
  DollarSign,
  Activity,
  Shield,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

interface NavigationSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  engineStarted: boolean;
  onStartEngine: () => void;
  onResetEngine: () => void;
  budgetSpent: number;
  budgetCapped: number;
  agentCalls: number;
  maxAgentCalls: number;
  isScanning: boolean;
}

export const NavigationSidebar: React.FC<NavigationSidebarProps> = ({
  isOpen,
  onClose,
  activeTab,
  setActiveTab,
  engineStarted,
  onStartEngine,
  onResetEngine,
  budgetSpent,
  budgetCapped,
  agentCalls,
  maxAgentCalls,
  isScanning
}) => {
  const navItems = [
    {
      id: 'scanner',
      label: 'Grounded Discovery & Candidates',
      sub: '6-Criteria Rubric & Search Log',
      icon: Search,
      badge: 'Step 1'
    },
    {
      id: 'blueprint',
      label: '10-Section Architecture Blueprint',
      sub: 'Tech Stack, .skills/ & RAG',
      icon: FileCode2,
      badge: 'Step 2'
    },
    {
      id: 'gatekeeper',
      label: '5-Step Gatekeeper & Fix Loop',
      sub: 'Orchestrator-Worker & 5-Cap Halt',
      icon: GitPullRequest,
      badge: 'Step 3'
    },
    {
      id: 'readiness',
      label: 'Readiness Gate & Decision Block',
      sub: '9 Blocking Rows & Audit Status',
      icon: CheckCircle2,
      badge: 'Step 4'
    },
    {
      id: 'manuals',
      label: 'AGENTS.md & PLAN.md Specs',
      sub: 'Stable Protocol & Disposable Brief',
      icon: BookOpen,
      badge: 'Specs'
    },
    {
      id: 'custom',
      label: 'Audit Custom Startup Idea',
      sub: 'Interactive Evaluator & Generator',
      icon: Sliders,
      badge: 'Workbench'
    }
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden transition-opacity"
          aria-hidden="true"
        />
      )}

      {/* Slide-over Drawer / Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-80 bg-stone-900 border-r border-stone-800 text-stone-200 flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top Header Section */}
        <div className="p-4 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FrameworksXPlusLogo size={36} />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-white text-sm tracking-tight">
                  Innovation Engine
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 font-bold">
                  FWXplus
                </span>
              </div>
              <p className="text-[11px] text-stone-400 font-mono">
                Frameworks x+
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Engine Status & Quick Actions Bar */}
        <div className="px-4 py-3 bg-stone-950/80 border-b border-stone-800 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-stone-400 font-mono">Status:</span>
            <span
              className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded ${
                engineStarted
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
              }`}
            >
              {engineStarted ? 'ACTIVE / RUNNING' : 'IDLE / AWAITING START'}
            </span>
          </div>

          {engineStarted ? (
            <button
              onClick={() => {
                onResetEngine();
                onClose();
              }}
              className="w-full py-2 px-3 bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-mono font-medium rounded-lg border border-stone-700 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-stone-400" />
              <span>Reset to Blank State</span>
            </button>
          ) : (
            <button
              onClick={() => {
                onStartEngine();
                onClose();
              }}
              disabled={isScanning}
              className="w-full py-2 px-3 bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold rounded-lg shadow-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>START INNOVATION ENGINE</span>
            </button>
          )}
        </div>

        {/* Navigation Items List */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1.5">
          <div className="px-3 pt-2 pb-1 text-[10px] font-mono uppercase tracking-wider text-stone-500">
            Workspace Modules
          </div>

          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  onClose();
                }}
                className={`w-full text-left p-2.5 rounded-xl transition-all flex items-start justify-between gap-2 group cursor-pointer ${
                  isActive
                    ? 'bg-amber-500/15 border border-amber-500/30 text-amber-300 shadow-sm'
                    : 'hover:bg-stone-800/60 text-stone-300 hover:text-white border border-transparent'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <div
                    className={`p-1.5 rounded-lg mt-0.5 ${
                      isActive ? 'bg-amber-500 text-stone-950 font-bold' : 'bg-stone-800 text-stone-400 group-hover:text-stone-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold leading-snug">{item.label}</div>
                    <div className="text-[10px] text-stone-400 leading-tight mt-0.5">{item.sub}</div>
                  </div>
                </div>

                <span
                  className={`text-[9px] font-mono px-1.5 py-0.5 rounded shrink-0 ${
                    isActive ? 'bg-amber-400 text-stone-950 font-bold' : 'bg-stone-800 text-stone-400'
                  }`}
                >
                  {item.badge}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Bottom System & Resource Telemetry */}
        <div className="p-4 border-t border-stone-800 bg-stone-950 space-y-3">
          <div className="text-[10px] font-mono uppercase text-stone-500 flex items-center gap-1.5">
            <Activity className="w-3 h-3 text-amber-400" />
            <span>Telemetry &amp; Guardrails</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
            <div className="bg-stone-900/80 p-2 rounded-lg border border-stone-800">
              <span className="text-stone-500 block text-[10px]">Research Budget</span>
              <span className="font-bold text-amber-300">${budgetSpent.toFixed(2)}</span>
              <span className="text-stone-600 text-[10px]"> / ${budgetCapped}</span>
            </div>
            <div className="bg-stone-900/80 p-2 rounded-lg border border-stone-800">
              <span className="text-stone-500 block text-[10px]">Agent Calls</span>
              <span className="font-bold text-white">{agentCalls}</span>
              <span className="text-stone-600 text-[10px]"> / {maxAgentCalls} max</span>
            </div>
          </div>

          <div className="text-[10px] text-stone-400 flex items-center justify-between pt-1 border-t border-stone-800/80">
            <span>Analyze. Structure. Execute.</span>
            <a
              href="https://fwxplus.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 hover:underline flex items-center gap-0.5"
            >
              <span>fwxplus.com</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
        </div>
      </aside>
    </>
  );
};
