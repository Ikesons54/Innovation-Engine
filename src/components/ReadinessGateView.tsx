import React, { useState } from 'react';
import { ReadinessGateItem, FinalDecisionBlock } from '../types';
import { CheckCircle2, Clock, AlertTriangle, Copy, Check, ShieldCheck, Lock } from 'lucide-react';

interface ReadinessGateViewProps {
  initialGates: ReadinessGateItem[];
  defaultDecision: FinalDecisionBlock;
}

export const ReadinessGateView: React.FC<ReadinessGateViewProps> = ({
  initialGates,
  defaultDecision
}) => {
  const [gates, setGates] = useState<ReadinessGateItem[]>(initialGates);
  const [copiedDecision, setCopiedDecision] = useState(false);

  // Toggle status for interactive simulation
  const handleToggleGate = (id: string) => {
    setGates(prev =>
      prev.map(g => {
        if (g.id === id) {
          return { ...g, status: g.status === 'Passed' ? 'Pending' : 'Passed' };
        }
        return g;
      })
    );
  };

  const pendingBlockingCount = gates.filter(g => g.blocking && g.status === 'Pending').length;
  const isAllBlockingPassed = pendingBlockingCount === 0;

  // Dynamic final decision based on gates
  const dynamicDecision: FinalDecisionBlock = {
    decision: isAllBlockingPassed ? 'BUILD' : 'VALIDATE_FIRST',
    confidence: 'HIGH',
    evidenceStatus: 'VERIFIED',
    buildMode: isAllBlockingPassed ? 'ALLOWED' : 'BLOCKED',
    humanApproval: isAllBlockingPassed ? 'GRANTED' : 'REQUIRED',
    rationale: isAllBlockingPassed
      ? 'All 9 mandatory readiness gates passed with verified evidence. Build Mode authorized under human supervision.'
      : `Build Mode is strictly BLOCKED. ${pendingBlockingCount} blocking readiness gate(s) (including Product Validation Sprint) remain Pending. Never build against unvalidated assumptions.`
  };

  const decisionString = `DECISION: ${dynamicDecision.decision}
CONFIDENCE: ${dynamicDecision.confidence}
EVIDENCE STATUS: ${dynamicDecision.evidenceStatus}
BUILD MODE: ${dynamicDecision.buildMode}
HUMAN APPROVAL: ${dynamicDecision.humanApproval}

Rationale:
${dynamicDecision.rationale}`;

  const handleCopyDecision = () => {
    navigator.clipboard.writeText(decisionString);
    setCopiedDecision(true);
    setTimeout(() => setCopiedDecision(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-stone-100">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                Pre-Release Readiness Audit
              </span>
              <span className="text-xs text-stone-500 font-mono">
                Section 10 Gatekeeper Enforcement
              </span>
            </div>
            <h2 className="text-xl font-bold text-stone-900 tracking-tight">
              Readiness Gate &amp; Final Decision Block
            </h2>
            <p className="text-xs text-stone-600 mt-1 max-w-3xl">
              5/5 code-review scores are necessary, not sufficient. A project is NEVER described as &quot;ready&quot; or allowed to enter production Build Mode while any blocking row remains Pending.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className={`px-4 py-2 rounded-lg border text-center ${
              isAllBlockingPassed
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-amber-50 border-amber-300 text-amber-950'
            }`}>
              <div className="text-[10px] font-bold uppercase tracking-wider">Gate Status</div>
              <div className="text-lg font-black font-mono">
                {isAllBlockingPassed ? 'ALL PASSED' : `${pendingBlockingCount} PENDING`}
              </div>
            </div>
          </div>
        </div>

        {/* Readiness Table */}
        <div className="pt-4 overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-stone-50 border-b border-stone-200 text-stone-600 uppercase text-[10px]">
              <tr>
                <th className="p-3 font-semibold w-40">Area</th>
                <th className="p-3 font-semibold">Required Evidence</th>
                <th className="p-3 font-semibold w-24 text-center">Blocking?</th>
                <th className="p-3 font-semibold w-28 text-center">Status</th>
                <th className="p-3 font-semibold text-stone-400">Audit Notes / Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {gates.map(gate => (
                <tr key={gate.id} className="hover:bg-stone-50/60">
                  <td className="p-3 font-bold text-stone-900">{gate.area}</td>
                  <td className="p-3 text-stone-700 leading-relaxed">{gate.requiredEvidence}</td>
                  <td className="p-3 text-center">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-stone-100 text-stone-800">
                      {gate.blocking ? 'YES' : 'NO'}
                    </span>
                  </td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => handleToggleGate(gate.id)}
                      title="Click to toggle status for audit simulation"
                      className={`px-2.5 py-1 rounded text-xs font-bold font-mono inline-flex items-center gap-1 transition-all ${
                        gate.status === 'Passed'
                          ? 'bg-emerald-100 text-emerald-900 border border-emerald-300 hover:bg-emerald-200'
                          : 'bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200'
                      }`}
                    >
                      {gate.status === 'Passed' ? (
                        <>
                          <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                          <span>Passed</span>
                        </>
                      ) : (
                        <>
                          <Clock className="w-3 h-3 text-amber-700" />
                          <span>Pending</span>
                        </>
                      )}
                    </button>
                  </td>
                  <td className="p-3 text-[11px] text-stone-500 font-mono leading-relaxed">
                    {gate.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Final Decision Format Box */}
      <div className="bg-stone-900 text-stone-100 rounded-xl border border-stone-800 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-stone-800">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400">
              Production Architecture Decision
            </span>
            <h3 className="text-base font-bold text-white mt-0.5">
              Standardized Final Decision Block
            </h3>
          </div>

          <button
            id="btn-copy-decision-block"
            onClick={handleCopyDecision}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold rounded-lg border border-stone-700 shadow-sm"
          >
            {copiedDecision ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedDecision ? 'Copied Block!' : 'Copy Decision Block'}</span>
          </button>
        </div>

        {/* Compact Terminal Block */}
        <div className="p-4 bg-stone-950 rounded-lg border border-stone-800 font-mono text-xs space-y-2 text-stone-200">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 pb-2 border-b border-stone-800">
            <div>
              <span className="text-stone-500">DECISION: </span>
              <span className={`font-bold ${
                dynamicDecision.decision === 'BUILD' ? 'text-emerald-400' : 'text-amber-400'
              }`}>
                {dynamicDecision.decision}
              </span>
            </div>
            <div>
              <span className="text-stone-500">CONFIDENCE: </span>
              <span className="font-bold text-white">{dynamicDecision.confidence}</span>
            </div>
            <div>
              <span className="text-stone-500">EVIDENCE STATUS: </span>
              <span className="font-bold text-emerald-400">{dynamicDecision.evidenceStatus}</span>
            </div>
            <div>
              <span className="text-stone-500">BUILD MODE: </span>
              <span className={`font-bold ${
                dynamicDecision.buildMode === 'ALLOWED' ? 'text-emerald-400' : 'text-red-400'
              }`}>
                {dynamicDecision.buildMode}
              </span>
            </div>
            <div>
              <span className="text-stone-500">HUMAN APPROVAL: </span>
              <span className="font-bold text-amber-300">{dynamicDecision.humanApproval}</span>
            </div>
          </div>

          <div className="pt-2 text-stone-300 text-xs leading-relaxed">
            <span className="text-stone-500 block text-[10px] uppercase font-bold mb-1">
              Engineering Rationale:
            </span>
            {dynamicDecision.rationale}
          </div>
        </div>

        <div className="text-[11px] text-stone-400 flex items-center gap-2">
          <Lock className="w-3.5 h-3.5 text-amber-400" />
          <span>
            Anti-Hype Principle: “Do not build” or “insufficient evidence” are successful, valid outcomes of this format. The system is optimizing for decision quality, not for always producing a build recommendation.
          </span>
        </div>
      </div>
    </div>
  );
};
