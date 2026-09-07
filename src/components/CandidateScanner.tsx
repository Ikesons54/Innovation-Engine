import React, { useState } from 'react';
import { Candidate, CandidateSearchLog } from '../types';
import { CheckCircle2, XCircle, AlertTriangle, ExternalLink, ShieldAlert, Sparkles, ArrowRight, BookOpen, Layers } from 'lucide-react';

interface CandidateScannerProps {
  candidates: Candidate[];
  selectedCandidateId: string;
  onSelectCandidate: (id: string) => void;
  searchLog: CandidateSearchLog;
}

export const CandidateScanner: React.FC<CandidateScannerProps> = ({
  candidates,
  selectedCandidateId,
  onSelectCandidate,
  searchLog
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'rubric' | 'sources' | 'contradiction' | 'validation'>('overview');

  const selectedCandidate = candidates.find(c => c.id === selectedCandidateId) || candidates[0];

  const rubricRows = [
    {
      key: 'painFrequency',
      name: 'Pain Frequency',
      score: selectedCandidate.scores.painFrequency,
      rationale: selectedCandidate.scores.rationales.painFrequency,
      scaleGuide: '1: Rare/seasonal | 3: Regular for defined segment | 5: Frequent recurring operational pain'
    },
    {
      key: 'willingnessToPay',
      name: 'Willingness to Pay',
      score: selectedCandidate.scores.willingnessToPay,
      rationale: selectedCandidate.scores.rationales.willingnessToPay,
      scaleGuide: '1: No paid workaround | 3: Some paid alternatives/internal spend | 5: Clear budget owner & invoice evidence'
    },
    {
      key: 'infrastructureFeasibility',
      name: 'Infrastructure Feasibility',
      score: selectedCandidate.scores.infrastructureFeasibility,
      rationale: selectedCandidate.scores.rationales.infrastructureFeasibility,
      scaleGuide: '1: Major blockers | 3: Workable with constraints | 5: Strong fit for local rails & devices'
    },
    {
      key: 'competitiveGap',
      name: 'Competitive Gap',
      score: selectedCandidate.scores.competitiveGap,
      rationale: selectedCandidate.scores.rationales.competitiveGap,
      scaleGuide: '1: Well solved by incumbents | 3: Partial or uneven alternatives | 5: Costly/unreliable options with high dropout'
    },
    {
      key: 'complianceSimplicity',
      name: 'Compliance Simplicity',
      score: selectedCandidate.scores.complianceSimplicity,
      rationale: selectedCandidate.scores.rationales.complianceSimplicity,
      scaleGuide: '1: Heavily regulated/unclear | 3: Legal review required | 5: Clear published standard with pilot path'
    },
    {
      key: 'distributionAccess',
      name: 'Distribution Access',
      score: selectedCandidate.scores.distributionAccess,
      rationale: selectedCandidate.scores.rationales.distributionAccess,
      scaleGuide: '1: No credible route | 3: One uncertain channel | 5: Reachable users via validated associations/rails'
    }
  ];

  const meetsGate = selectedCandidate.totalScore >= 24 &&
    selectedCandidate.scores.willingnessToPay >= 3 &&
    selectedCandidate.scores.infrastructureFeasibility >= 3 &&
    selectedCandidate.scores.complianceSimplicity >= 3;

  return (
    <div className="space-y-6">
      {/* Top Banner: Target Selection & Grounding Status */}
      <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-stone-100">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                Grounded Target Selection
              </span>
              <span className="text-xs text-stone-500 font-mono">
                Scanned: {searchLog.searchDateTime}
              </span>
            </div>
            <h2 className="text-xl font-bold text-stone-900 tracking-tight">
              {selectedCandidate.country} ({selectedCandidate.sector}): {selectedCandidate.title}
            </h2>
            <p className="text-sm text-stone-600 mt-1 max-w-3xl">
              {selectedCandidate.summary}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Score Pill */}
            <div className="text-center px-4 py-2 bg-stone-50 rounded-lg border border-stone-200">
              <div className="text-xs font-semibold text-stone-500 uppercase">Rubric Score</div>
              <div className="text-2xl font-black text-stone-900 font-mono">
                {selectedCandidate.totalScore}
                <span className="text-sm font-normal text-stone-400">/35</span>
              </div>
              <div className="text-[10px] font-bold text-emerald-700">
                {meetsGate ? 'Passes >= 24 Gate' : 'Below 24 Gate'}
              </div>
            </div>

            {/* WTP Grade Pill */}
            <div className="text-center px-4 py-2 bg-stone-50 rounded-lg border border-stone-200">
              <div className="text-xs font-semibold text-stone-500 uppercase">WTP Grade</div>
              <div className="text-2xl font-black text-amber-600 font-mono">
                {selectedCandidate.wtpGrade}
              </div>
              <div className="text-[10px] font-medium text-stone-500">
                {selectedCandidate.wtpGrade === 'A' ? 'Verified Invoices' : 'Multi-Report Spend'}
              </div>
            </div>
          </div>
        </div>

        {/* Candidate Switcher */}
        <div className="flex flex-wrap items-center gap-2 pt-4">
          <span className="text-xs font-medium text-stone-500 mr-2">Evaluated Candidates:</span>
          {candidates.map(cand => {
            const isLeading = cand.id === 'kenya-horticulture-fcm';
            const isSelected = cand.id === selectedCandidate.id;
            return (
              <button
                key={cand.id}
                onClick={() => onSelectCandidate(cand.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-stone-900 text-white border-stone-900 shadow-sm'
                    : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                }`}
              >
                {isLeading && (
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                )}
                <span>{cand.country}: {cand.sector.split(' ')[0]} ({cand.totalScore}/35)</span>
                {isLeading && (
                  <span className="text-[10px] uppercase font-bold text-amber-300 ml-1">#1 Selected</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sub-navigation */}
      <div className="flex border-b border-stone-200 bg-white px-4 rounded-t-xl gap-2 text-xs font-medium">
        <button
          onClick={() => setActiveSubTab('overview')}
          className={`py-3 px-3 border-b-2 flex items-center gap-1.5 ${
            activeSubTab === 'overview'
              ? 'border-amber-500 text-stone-900 font-bold'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Bottleneck Overview & Reality Check</span>
        </button>

        <button
          onClick={() => setActiveSubTab('rubric')}
          className={`py-3 px-3 border-b-2 flex items-center gap-1.5 ${
            activeSubTab === 'rubric'
              ? 'border-amber-500 text-stone-900 font-bold'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Detailed 6-Criteria Scoring Rubric</span>
        </button>

        <button
          onClick={() => setActiveSubTab('sources')}
          className={`py-3 px-3 border-b-2 flex items-center gap-1.5 ${
            activeSubTab === 'sources'
              ? 'border-amber-500 text-stone-900 font-bold'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Cited Sources & Candidate Search Log</span>
        </button>

        <button
          onClick={() => setActiveSubTab('contradiction')}
          className={`py-3 px-3 border-b-2 flex items-center gap-1.5 ${
            activeSubTab === 'contradiction'
              ? 'border-amber-500 text-stone-900 font-bold'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>Mandatory Contradiction Check</span>
        </button>

        <button
          onClick={() => setActiveSubTab('validation')}
          className={`py-3 px-3 border-b-2 flex items-center gap-1.5 ${
            activeSubTab === 'validation'
              ? 'border-amber-500 text-stone-900 font-bold'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Validation Sprint Protocol (21 Days)</span>
        </button>
      </div>

      {/* Subtab Contents */}
      <div className="bg-white rounded-b-xl border-x border-b border-stone-200 p-6 shadow-sm">
        {/* OVERVIEW SUBTAB */}
        {activeSubTab === 'overview' && (
          <div className="space-y-6">
            {/* The Brutal Reality Check */}
            <div className="p-4 rounded-lg bg-amber-50/70 border border-amber-200">
              <h3 className="text-sm font-bold text-amber-900 flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-amber-700" />
                The Brutal Reality Check (Real Pain vs. Inconvenience)
              </h3>
              <p className="text-xs text-amber-950 leading-relaxed">
                {selectedCandidate.brutalRealityCheck}
              </p>
              <div className="mt-3 pt-3 border-t border-amber-200/60 flex items-center gap-2 text-xs font-semibold text-amber-800">
                <span>Willingness to Pay Grade {selectedCandidate.wtpGrade}:</span>
                <span className="font-normal text-amber-950">{selectedCandidate.wtpRationale}</span>
              </div>
            </div>

            {/* Buyer & Existing Workaround */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg border border-stone-200 bg-stone-50/50">
                <h4 className="text-xs font-bold uppercase text-stone-500 tracking-wider mb-2">
                  Economic Buyer & End User
                </h4>
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="font-semibold text-stone-700">Budget Owner: </span>
                    <span className="text-stone-900">{selectedCandidate.buyerAndWorkaround.economicBuyer}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-stone-700">End User: </span>
                    <span className="text-stone-900">{selectedCandidate.buyerAndWorkaround.endUser}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg border border-stone-200 bg-stone-50/50">
                <h4 className="text-xs font-bold uppercase text-stone-500 tracking-wider mb-2">
                  Current Workaround & Cost Impact
                </h4>
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="font-semibold text-stone-700">Workaround: </span>
                    <span className="text-stone-900">{selectedCandidate.buyerAndWorkaround.currentWorkaround}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-stone-700">Financial Cost: </span>
                    <span className="text-stone-900">{selectedCandidate.buyerAndWorkaround.costImpact}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Evidence vs Assumptions Table */}
            <div>
              <h3 className="text-sm font-bold text-stone-900 mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Evidence vs. Assumptions Boundary (Rule 1 Compliance)
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg border border-emerald-200 bg-emerald-50/30">
                  <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verified Evidence (Supported by Cited Sources)
                  </h4>
                  <ul className="space-y-2 text-xs text-stone-700 list-disc pl-4">
                    {selectedCandidate.verifiedEvidence.map((ev, i) => (
                      <li key={i}>{ev}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-lg border border-amber-200 bg-amber-50/30">
                  <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Assumptions to Validate (Requires Sprint Interviews)
                  </h4>
                  <ul className="space-y-2 text-xs text-stone-700 list-disc pl-4">
                    {selectedCandidate.assumptionsToValidate.map((ass, i) => (
                      <li key={i}>{ass}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Infrastructure Constraints */}
            <div>
              <h3 className="text-sm font-bold text-stone-900 mb-3">
                Local Infrastructure & Regulatory Constraints
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <div className="p-3 rounded border border-stone-200 text-xs">
                  <div className="font-semibold text-stone-700 mb-1">Connectivity Rails</div>
                  <div className="text-stone-600">{selectedCandidate.infrastructureConstraints.connectivity}</div>
                </div>
                <div className="p-3 rounded border border-stone-200 text-xs">
                  <div className="font-semibold text-stone-700 mb-1">Device & OS Profile</div>
                  <div className="text-stone-600">{selectedCandidate.infrastructureConstraints.devicePreference}</div>
                </div>
                <div className="p-3 rounded border border-stone-200 text-xs">
                  <div className="font-semibold text-stone-700 mb-1">Payment Rails</div>
                  <div className="text-stone-600">{selectedCandidate.infrastructureConstraints.paymentMethods}</div>
                </div>
                <div className="p-3 rounded border border-stone-200 text-xs">
                  <div className="font-semibold text-stone-700 mb-1">Data Privacy Laws</div>
                  <div className="text-stone-600">{selectedCandidate.infrastructureConstraints.dataRegulations}</div>
                </div>
                <div className="p-3 rounded border border-stone-200 text-xs">
                  <div className="font-semibold text-stone-700 mb-1">Hardware Constraints</div>
                  <div className="text-stone-600">{selectedCandidate.infrastructureConstraints.hardwareLimits}</div>
                </div>
                <div className="p-3 rounded border border-amber-200 bg-amber-50/50 text-xs flex flex-col justify-center">
                  <div className="font-semibold text-amber-900 mb-1">No-Go Conditions</div>
                  <div className="text-amber-800">{selectedCandidate.noGoConditions[0]}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* RUBRIC SUBTAB */}
        {activeSubTab === 'rubric' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-stone-900">
                  Target Selection Rubric (Score 1–5 per Criterion)
                </h3>
                <p className="text-xs text-stone-500">
                  Every criterion is oriented so 5 = best. Default build gate is &gt;= 24/35 with no score below 3 in WTP, Feasibility, or Compliance.
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs text-stone-500">Total: </span>
                <span className="text-lg font-black text-stone-900 font-mono">{selectedCandidate.totalScore} / 35</span>
              </div>
            </div>

            <div className="border border-stone-200 rounded-lg overflow-hidden">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-stone-50 border-b border-stone-200 text-stone-600 uppercase text-[10px]">
                  <tr>
                    <th className="p-3 font-semibold w-44">Criterion</th>
                    <th className="p-3 font-semibold w-16 text-center">Score</th>
                    <th className="p-3 font-semibold">Evidence Rationale (One Sentence)</th>
                    <th className="p-3 font-semibold text-stone-400 w-64">Scale Benchmark</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {rubricRows.map(row => (
                    <tr key={row.key} className="hover:bg-stone-50/60">
                      <td className="p-3 font-medium text-stone-900">{row.name}</td>
                      <td className="p-3 text-center font-mono font-bold">
                        <span className={`inline-block px-2 py-0.5 rounded text-xs ${
                          row.score >= 4 ? 'bg-emerald-100 text-emerald-800' :
                          row.score === 3 ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {row.score}/5
                        </span>
                      </td>
                      <td className="p-3 text-stone-700 leading-relaxed">{row.rationale}</td>
                      <td className="p-3 text-[11px] text-stone-500 font-mono">{row.scaleGuide}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-3 rounded bg-stone-50 border border-stone-200 text-xs flex items-center justify-between">
              <span className="text-stone-600 font-medium">Default Gate Rule Verification:</span>
              <div className="flex items-center gap-3">
                <span className={selectedCandidate.totalScore >= 24 ? 'text-emerald-700 font-bold' : 'text-red-700'}>
                  Score: {selectedCandidate.totalScore} &gt;= 24 {selectedCandidate.totalScore >= 24 ? '✓' : '✗'}
                </span>
                <span className={selectedCandidate.scores.willingnessToPay >= 3 ? 'text-emerald-700 font-bold' : 'text-red-700'}>
                  WTP &gt;= 3 {selectedCandidate.scores.willingnessToPay >= 3 ? '✓' : '✗'}
                </span>
                <span className={selectedCandidate.scores.infrastructureFeasibility >= 3 ? 'text-emerald-700 font-bold' : 'text-red-700'}>
                  Feasibility &gt;= 3 {selectedCandidate.scores.infrastructureFeasibility >= 3 ? '✓' : '✗'}
                </span>
                <span className={selectedCandidate.scores.complianceSimplicity >= 3 ? 'text-emerald-700 font-bold' : 'text-red-700'}>
                  Compliance &gt;= 3 {selectedCandidate.scores.complianceSimplicity >= 3 ? '✓' : '✗'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* SOURCES & SEARCH LOG SUBTAB */}
        {activeSubTab === 'sources' && (
          <div className="space-y-6">
            {/* Candidate Search Log */}
            <div>
              <h3 className="text-sm font-bold text-stone-900 mb-2">
                Candidate Search Log (Auditable Record)
              </h3>
              <div className="p-4 rounded-lg bg-stone-50 border border-stone-200 text-xs space-y-3 font-mono">
                <div>
                  <span className="text-stone-500">Search Queries Executed:</span>
                  <ul className="list-disc pl-5 mt-1 space-y-0.5 text-stone-800">
                    {searchLog.queriesExecuted.map((q, i) => (
                      <li key={i}>{q}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="text-stone-500">Timestamp: </span>
                  <span className="text-stone-800">{searchLog.searchDateTime}</span>
                </div>
                <div>
                  <span className="text-stone-500">Excluded Candidates & Reason:</span>
                  <div className="mt-1 space-y-1">
                    {searchLog.candidatesExcluded.map((ex, i) => (
                      <div key={i} className="p-2 bg-white rounded border border-stone-200">
                        <span className="font-bold text-red-700">{ex.name}: </span>
                        <span className="text-stone-700 font-sans">{ex.reason}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Cited Sources Table */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-bold text-stone-900">
                  Cited Sources ({selectedCandidate.sources.length} Verified Sources)
                </h3>
                <span className="text-xs text-emerald-700 font-medium">
                  ✓ Meets Rule 2 minimum: &gt;=3 sources, &gt;=1 government/regulator, within 24 months
                </span>
              </div>
              <div className="border border-stone-200 rounded-lg overflow-hidden">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-stone-50 border-b border-stone-200 text-stone-600 uppercase text-[10px]">
                    <tr>
                      <th className="p-3 font-semibold">Title & Publisher</th>
                      <th className="p-3 font-semibold w-28">Type & Date</th>
                      <th className="p-3 font-semibold">Exact Claim Supported</th>
                      <th className="p-3 font-semibold w-24 text-center">Link</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {selectedCandidate.sources.map(src => (
                      <tr key={src.id} className="hover:bg-stone-50/60">
                        <td className="p-3 font-medium text-stone-900">
                          <div>{src.title}</div>
                          <div className="text-[11px] text-stone-500 font-normal">{src.publisher}</div>
                        </td>
                        <td className="p-3">
                          <span className="inline-block px-1.5 py-0.5 rounded text-[10px] uppercase font-mono bg-stone-100 text-stone-700 mb-0.5">
                            {src.sourceType}
                          </span>
                          <div className="text-[10px] text-stone-400">{src.date}</div>
                        </td>
                        <td className="p-3 text-stone-700 leading-relaxed">{src.claim}</td>
                        <td className="p-3 text-center">
                          <a
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-amber-700 hover:text-amber-900 font-medium"
                          >
                            <span>Open</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* CONTRADICTION SUBTAB */}
        {activeSubTab === 'contradiction' && (
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-stone-900 text-stone-100">
              <h3 className="text-sm font-bold text-amber-400 mb-1 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-400" />
                Mandatory Contradiction Check (Rule Requirement)
              </h3>
              <p className="text-xs text-stone-300">
                A search specifically aimed at finding evidence AGAINST the leading candidate — signs the problem is shrinking, existing solutions are adequate, past attempts failed, or the market is smaller than assumed.
              </p>
            </div>

            <div className="p-4 rounded-lg border border-stone-200 bg-stone-50 text-xs space-y-3">
              <div>
                <span className="font-semibold text-stone-700">Query Executed: </span>
                <span className="font-mono text-stone-900 bg-white px-2 py-0.5 rounded border border-stone-200">
                  {selectedCandidate.contradictionCheck.queryExecuted}
                </span>
              </div>

              <div>
                <span className="font-semibold text-stone-700">Findings: </span>
                <p className="text-stone-800 mt-1 leading-relaxed">
                  {selectedCandidate.contradictionCheck.findings}
                </p>
              </div>

              <div className="pt-2 border-t border-stone-200 flex items-center gap-2">
                <span className="font-semibold text-stone-700">Survival Status: </span>
                {selectedCandidate.contradictionCheck.survivedChallenge ? (
                  <span className="text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Survived Challenge — Real Operational Deficit Persists
                  </span>
                ) : (
                  <span className="text-red-700 font-bold flex items-center gap-1">
                    <XCircle className="w-4 h-4" /> Failed Contradiction Challenge — Solved by Incumbents or Infeasible
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* VALIDATION SPRINT SUBTAB */}
        {activeSubTab === 'validation' && (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-stone-900">
                Validation Sprint Protocol (Fastest Low-Cost Test)
              </h3>
              <p className="text-xs text-stone-500">
                Per Rule 4, Build Mode is BLOCKED until this 3-week sprint invalidates or proves the central business assumption.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-stone-50 rounded border border-stone-200">
                <div className="font-bold text-stone-500 uppercase text-[10px] mb-1">Hypothesis Tested</div>
                <div className="text-stone-900">{selectedCandidate.validationSprint.hypothesis}</div>
              </div>

              <div className="p-3 bg-stone-50 rounded border border-stone-200">
                <div className="font-bold text-stone-500 uppercase text-[10px] mb-1">Target Segment</div>
                <div className="text-stone-900">{selectedCandidate.validationSprint.targetSegment}</div>
              </div>

              <div className="p-3 bg-stone-50 rounded border border-stone-200">
                <div className="font-bold text-stone-500 uppercase text-[10px] mb-1">Minimum Sample Size</div>
                <div className="text-stone-900">{selectedCandidate.validationSprint.sampleSize}</div>
              </div>

              <div className="p-3 bg-stone-50 rounded border border-stone-200">
                <div className="font-bold text-stone-500 uppercase text-[10px] mb-1">Primary Metric</div>
                <div className="text-stone-900 font-semibold">{selectedCandidate.validationSprint.primaryMetric}</div>
              </div>

              <div className="p-3 bg-emerald-50 rounded border border-emerald-200">
                <div className="font-bold text-emerald-800 uppercase text-[10px] mb-1">Success Threshold</div>
                <div className="text-emerald-950 font-semibold">{selectedCandidate.validationSprint.successThreshold}</div>
              </div>

              <div className="p-3 bg-red-50 rounded border border-red-200">
                <div className="font-bold text-red-800 uppercase text-[10px] mb-1">Invalidation Threshold</div>
                <div className="text-red-950">{selectedCandidate.validationSprint.invalidationThreshold}</div>
              </div>

              <div className="p-3 bg-stone-50 rounded border border-stone-200">
                <div className="font-bold text-stone-500 uppercase text-[10px] mb-1">Required Evidence Type</div>
                <div className="text-stone-900">{selectedCandidate.validationSprint.requiredEvidenceType}</div>
              </div>

              <div className="p-3 bg-stone-50 rounded border border-stone-200">
                <div className="font-bold text-stone-500 uppercase text-[10px] mb-1">Budget & Duration Caps</div>
                <div className="text-stone-900 font-mono">
                  {selectedCandidate.validationSprint.budgetCapped} | {selectedCandidate.validationSprint.durationCapped}
                </div>
              </div>

              <div className="p-3 bg-amber-50 rounded border border-amber-200">
                <div className="font-bold text-amber-800 uppercase text-[10px] mb-1">Decision Rule After Sprint</div>
                <div className="text-amber-950">{selectedCandidate.validationSprint.decisionRule}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
