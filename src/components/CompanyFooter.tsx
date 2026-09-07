import React from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { FrameworksXPlusLogo } from './FrameworksXPlusLogo';

export const CompanyFooter: React.FC = () => {
  return (
    <footer id="fwxplus-company-footer" className="border-t border-stone-200 bg-stone-900 text-stone-300 py-6 px-4 sm:px-6 mt-12 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Side: Brand, Slogan, and Legal Full Name */}
        <div className="flex flex-col sm:flex-row items-center sm:items-center gap-3 text-center sm:text-left">
          <FrameworksXPlusLogo size={36} />
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
            <div className="flex items-center gap-1.5 justify-center sm:justify-start">
              <span className="font-sans font-black text-white text-sm tracking-tight">
                Frameworks
              </span>
              <span className="font-sans font-black text-cyan-400 text-sm">
                x+
              </span>
              <span className="text-[11px] font-mono text-stone-400">
                (FWXplus)
              </span>
            </div>
            <span className="hidden sm:inline text-stone-600">•</span>
            <span className="text-xs text-stone-400 tracking-wide font-medium">
              Analyze. Structure. Execute.
            </span>
          </div>
        </div>

        {/* Center / Right Side: Website Link & Copyright Version Notice */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-xs">
          <a
            href="https://fwxplus.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-amber-400 hover:text-amber-300 transition-colors font-medium hover:underline"
          >
            <span>Fwxplus.com</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <span className="hidden sm:inline text-stone-600">•</span>
          <div className="font-mono text-[11px] text-stone-400">
            © Copyright 2026 FWXplus
          </div>
        </div>
      </div>

      {/* Sub-bar: Governance & Integrity Verification */}
      <div className="max-w-7xl mx-auto mt-4 pt-3 border-t border-stone-800 text-[10px] text-stone-500 font-mono flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-500/80" />
          <span>Controlled Repository Standard • AGENTS.md &amp; PLAN.md Governed</span>
        </div>
        <div>
          <span>Anti-Hype Multi-Agent Systems Architecture • Proprietary IP of Frameworks x+</span>
        </div>
      </div>
    </footer>
  );
};
