import React, { useState } from 'react';
import { WorkerContract, GatekeeperAttempt } from '../types';
import { Shield, Wrench, AlertTriangle, CheckCircle2, XCircle, Play, UserCheck, RefreshCw, Lock, Terminal } from 'lucide-react';

interface Scenario {
  id: string;
  name: string;
  category: string;
  targetFile: string;
  isHighRiskPath: boolean;
  initialScore: number;
  initialRemarks: string;
  initialCitations: string[];
  severity: 'None' | 'Low' | 'Medium' | 'High' | 'Critical';
  willHalt: boolean;
  finalScore: number;
  resolutionAttempts: {
    attemptNumber: number;
    score: number;
    remarks: string;
    citations: string[];
    debuggerAction: string;
  }[];
}

const presetScenarios: Scenario[] = [
  {
    id: 'scen-offline-queue',
    name: 'Task #102: Offline Crate Queue Backoff & Retry Logic',
    category: 'Core Logic (Low Risk Path)',
    targetFile: '/app/src/core/offline_storage.ts:42',
    isHighRiskPath: false,
    initialScore: 3,
    initialRemarks: 'Queue fails to implement exponential backoff when rural cellular signal drops during 500-crate aggregation sync.',
    initialCitations: ['test_offline_network_drop.ts:L28', '/app/src/core/offline_storage.ts:L42-L58'],
    severity: 'Medium',
    willHalt: false,
    finalScore: 5,
    resolutionAttempts: [
      {
        attemptNumber: 1,
        score: 3,
        remarks: 'Failing test_offline_network_drop: Queue drops unsynced crates on sudden TCP reset.',
        citations: ['test_offline_network_drop.ts:L28'],
        debuggerAction: 'Added IndexedDB write-ahead log buffer with persistent transactional retry counter.'
      },
      {
        attemptNumber: 2,
        score: 5,
        remarks: 'All 14 unit tests pass. Offline queue persists 500 crates and resumes upon reconnection. No critical/high risks.',
        citations: ['tests/unit/offline_queue.test.ts (14/14 passed)'],
        debuggerAction: 'Surgical patch verified. Auto-merge approved.'
      }
    ]
  },
  {
    id: 'scen-mpesa-auth',
    name: 'Task #204: Safaricom M-Pesa B2B Disbursement Webhook',
    category: 'Payment & Webhooks (HIGH-RISK PATH)',
    targetFile: '/app/src/api/webhooks/mpesa.ts:18',
    isHighRiskPath: true,
    initialScore: 1,
    initialRemarks: 'CRITICAL SECURITY VULNERABILITY: Endpoint parses disbursement payload without validating Safaricom HMAC-SHA256 signature.',
    initialCitations: ['Threat Model Item #3 (M-Pesa Webhook Spoofing)', '/app/src/api/webhooks/mpesa.ts:L18'],
    severity: 'Critical',
    willHalt: false,
    finalScore: 5,
    resolutionAttempts: [
      {
        attemptNumber: 1,
        score: 1,
        remarks: 'Unauthenticated POST request executes ledger disbursement. Missing Safaricom IP whitelist and signature check.',
        citations: ['/app/src/api/webhooks/mpesa.ts:L18'],
        debuggerAction: 'Added crypto.timingSafeEqual HMAC check and IP CIDR validation against Safaricom subnet.'
      },
      {
        attemptNumber: 2,
        score: 5,
        remarks: 'Security vulnerability resolved. Signature verified in constant time. Note: HIGH-RISK PATH overrides auto-merge.',
        citations: ['tests/integration/mpesa_security.test.ts:L44'],
        debuggerAction: 'Patch complete. Paused at Human Approval Gate for payment rails.'
      }
    ]
  },
  {
    id: 'scen-doc-label',
    name: 'Task #105: KEPHIS Inspection PDF Header Branding',
    category: 'Documentation & UI',
    targetFile: '/app/src/core/pdf_generator.ts:77',
    isHighRiskPath: false,
    initialScore: 4,
    initialRemarks: 'Conditionally Approved: Minor cosmetic typography discrepancy on packhouse accreditation certificate box.',
    initialCitations: ['Acceptance Criteria 4.2 (KEPHIS Form A Layout)'],
    severity: 'Low',
    willHalt: false,
    finalScore: 4,
    resolutionAttempts: [
      {
        attemptNumber: 1,
        score: 4,
        remarks: 'No critical/high severity bugs. 1 low-severity styling issue. Rule 5/6 blocks merge until human signs off on 4/5.',
        citations: ['/app/src/core/pdf_generator.ts:L77'],
        debuggerAction: 'Awaiting human authorization to merge with low-severity cosmetic deviation.'
      }
    ]
  },
  {
    id: 'scen-hard-halt',
    name: 'Task #309: Multi-Master Crate UUID Clock Skew Race Condition',
    category: 'Distributed State (Persistent Flaw)',
    targetFile: '/app/src/core/lot_hasher.ts:114',
    isHighRiskPath: false,
    initialScore: 2,
    initialRemarks: 'Flawed cryptographic salt creates duplicate lot hashes when two field tablets record crate scans at identical timestamps.',
    initialCitations: ['test_concurrent_scans.ts:L91'],
    severity: 'High',
    willHalt: true,
    finalScore: 2,
    resolutionAttempts: [
      {
        attemptNumber: 1,
        score: 2,
        remarks: 'Patch 1 failed: Monotonic sequence still collides on battery reset.',
        citations: ['test_concurrent_scans.ts:L91'],
        debuggerAction: 'Replaced date millisecond clock with device MAC address salt.'
      },
      {
        attemptNumber: 2,
        score: 3,
        remarks: 'Patch 2 failed: Android 10+ randomizes MAC address, causing non-deterministic hashes.',
        citations: ['/app/src/core/lot_hasher.ts:L114'],
        debuggerAction: 'Attempted to use hardware serial number.'
      },
      {
        attemptNumber: 3,
        score: 2,
        remarks: 'Patch 3 failed: Hardware serial access requires privileged READ_PHONE_STATE permission rejected by OS sandbox.',
        citations: ['test_sandbox_permissions.ts:L12'],
        debuggerAction: 'Switched to cryptographically random UUID v4 with client-side CSPRNG.'
      },
      {
        attemptNumber: 4,
        score: 3,
        remarks: 'Patch 4 failed: Client-side CSPRNG seeds identically in cold-booted web workers.',
        citations: ['test_worker_determinism.ts:L33'],
        debuggerAction: 'Attempted WebCrypto seed mix with touch entropy.'
      },
      {
        attemptNumber: 5,
        score: 2,
        remarks: 'Patch 5 failed: Still failing concurrency fixture under simulated 1,000 worker load. MAX 5 CONSECUTIVE ATTEMPTS REACHED.',
        citations: ['test_concurrent_scans.ts:L91'],
        debuggerAction: 'HARD HALT: Execution paused. Agent Failure Report dispatched to human engineering lead.'
      }
    ]
  }
];

export const GatekeeperSimulator: React.FC = () => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(presetScenarios[0].id);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [humanApproved, setHumanApproved] = useState<boolean>(false);

  const scenario = presetScenarios.find(s => s.id === selectedScenarioId) || presetScenarios[0];

  const handleSelectScenario = (id: string) => {
    setSelectedScenarioId(id);
    setCurrentStepIndex(0);
    setIsRunning(false);
    setHumanApproved(false);
  };

  const handleRunLoop = () => {
    setIsRunning(true);
    setCurrentStepIndex(0);
    setHumanApproved(false);

    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      if (step <= scenario.resolutionAttempts.length) {
        setCurrentStepIndex(step);
      } else {
        clearInterval(interval);
        setIsRunning(false);
      }
    }, 1200);
  };

  const currentAttempt = currentStepIndex > 0 ? scenario.resolutionAttempts[currentStepIndex - 1] : null;
  const isFinished = currentStepIndex >= scenario.resolutionAttempts.length;

  const currentScore = currentAttempt ? currentAttempt.score : scenario.initialScore;
  const isHalted = scenario.willHalt && isFinished;
  const needsHumanApproval = !isHalted && isFinished && (currentScore === 4 || (currentScore === 5 && scenario.isHighRiskPath));

  return (
    <div className="space-y-6">
      {/* Overview & Rule Banner */}
      <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-stone-100">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                Orchestrator-Worker Testbench
              </span>
              <span className="text-xs text-stone-500 font-mono">
                Model: Reviewer (Frontier Reasoning) &amp; Debugger (Coding Mechanic)
              </span>
            </div>
            <h2 className="text-xl font-bold text-stone-900 tracking-tight">
              5-Step Gatekeeper &amp; Patch Loop Simulator
            </h2>
            <p className="text-xs text-stone-600 mt-1 max-w-3xl">
              Strict Gatekeeper Protocol: Score 5/5 allows merge (unless high-risk path); 4/5 requires explicit human sign-off; &lt;= 3/5 triggers surgical patch attempts. Max 5 consecutive attempts before Hard Halt.
            </p>
          </div>

          <button
            id="btn-run-gatekeeper-loop"
            onClick={handleRunLoop}
            disabled={isRunning}
            className="flex items-center gap-2 px-4 py-2 bg-stone-900 hover:bg-stone-800 active:bg-stone-950 text-white text-xs font-bold rounded-lg shadow-sm disabled:opacity-50"
          >
            {isRunning ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-400" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current text-amber-400" />
            )}
            <span>{isRunning ? 'Running Gatekeeper Loop...' : 'Execute Loop Simulation'}</span>
          </button>
        </div>

        {/* Preset Selector */}
        <div className="pt-4 flex flex-wrap gap-2">
          <span className="text-xs font-semibold text-stone-500 self-center mr-1">Select Code Task:</span>
          {presetScenarios.map(sc => (
            <button
              key={sc.id}
              onClick={() => handleSelectScenario(sc.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                sc.id === selectedScenarioId
                  ? 'bg-stone-900 text-white border-stone-900 shadow-xs'
                  : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
              }`}
            >
              <span>{sc.name.split(':')[0]}: {sc.category.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Simulation Dashboard */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left Side: Worker Contract & Target Code */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-4 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-stone-100">
              <h3 className="text-xs font-bold uppercase text-stone-500 tracking-wider">
                Task Specification
              </h3>
              {scenario.isHighRiskPath ? (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-100 text-red-800 border border-red-200 flex items-center gap-1">
                  <Lock className="w-3 h-3" /> High-Risk Path (Auth/Payment/PII)
                </span>
              ) : (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-stone-100 text-stone-700">
                  Standard Feature Branch
                </span>
              )}
            </div>

            <div className="text-xs space-y-2">
              <div>
                <span className="font-semibold text-stone-700">Task Name: </span>
                <span className="text-stone-900 font-medium">{scenario.name}</span>
              </div>
              <div>
                <span className="font-semibold text-stone-700">Target File: </span>
                <span className="font-mono text-stone-800 bg-stone-50 px-1.5 py-0.5 rounded border border-stone-200 text-[11px]">
                  {scenario.targetFile}
                </span>
              </div>
              <div>
                <span className="font-semibold text-stone-700">Branch Name: </span>
                <span className="font-mono text-stone-800 text-[11px]">
                  agent/coder/{scenario.id.replace('scen-', 'task-')}
                </span>
              </div>
            </div>

            {/* Worker Contract JSON Box */}
            <div className="pt-2">
              <div className="text-[10px] font-mono text-stone-400 uppercase mb-1 flex items-center gap-1">
                <Terminal className="w-3 h-3 text-stone-500" />
                <span>Worker Contract Payload (Idempotent &amp; Signed)</span>
              </div>
              <pre className="p-2.5 bg-stone-900 text-stone-200 rounded-lg text-[10px] font-mono overflow-x-auto leading-relaxed border border-stone-800">
{`{
  "task_id": "${scenario.id}",
  "agent_role": "coder",
  "capability_token": "sig_ed25519_8f3a9e...",
  "target_path": "${scenario.targetFile.split(':')[0]}",
  "timeout_seconds": 120,
  "max_retries": 5,
  "status": "${currentStepIndex === 0 ? 'queued' : isFinished ? 'completed' : 'running'}"
}`}
              </pre>
            </div>
          </div>

          {/* High-Risk Path Warning */}
          {scenario.isHighRiskPath && (
            <div className="p-3 bg-red-50 rounded-xl border border-red-200 text-xs text-red-950 space-y-1">
              <div className="font-bold flex items-center gap-1 text-red-900">
                <AlertTriangle className="w-3.5 h-3.5 text-red-700" />
                Rule 6 High-Risk Override Active
              </div>
              <p className="text-[11px] leading-relaxed">
                Even with a 5/5 score, code touching authentication, payments, database migrations, or PII handling CANNOT auto-merge. A human must inspect and confirm merge.
              </p>
            </div>
          )}
        </div>

        {/* Right Side: Gatekeeper Execution Console */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-stone-200 shadow-sm p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-stone-100">
            <div>
              <div className="text-xs font-bold text-stone-900">
                Gatekeeper Reviewer &amp; Mechanic Feedback Log
              </div>
              <div className="text-[11px] text-stone-500">
                Step {currentStepIndex} of {scenario.resolutionAttempts.length}
              </div>
            </div>

            {/* Current Score Display */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-stone-500 font-medium">Reviewer Score:</span>
              <span className={`px-2.5 py-1 rounded text-sm font-mono font-bold ${
                currentScore === 5 ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' :
                currentScore === 4 ? 'bg-amber-100 text-amber-900 border border-amber-300' :
                'bg-red-100 text-red-900 border border-red-300'
              }`}>
                {currentScore} / 5
              </span>
            </div>
          </div>

          {/* Stepper Display */}
          <div className="space-y-3">
            {scenario.resolutionAttempts.slice(0, currentStepIndex > 0 ? currentStepIndex : 1).map((att, idx) => (
              <div
                key={idx}
                className={`p-3.5 rounded-lg border text-xs transition-all ${
                  att.score === 5
                    ? 'bg-emerald-50/50 border-emerald-200'
                    : att.score === 4
                    ? 'bg-amber-50/50 border-amber-200'
                    : 'bg-stone-50 border-stone-200'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-stone-800">
                      Attempt #{att.attemptNumber}
                    </span>
                    <span className={`px-1.5 py-0.2 rounded text-[10px] font-mono font-semibold ${
                      att.score >= 5 ? 'bg-emerald-200 text-emerald-900' :
                      att.score === 4 ? 'bg-amber-200 text-amber-900' : 'bg-red-200 text-red-900'
                    }`}>
                      Score: {att.score}/5
                    </span>
                  </div>
                  <span className="text-[10px] text-stone-400 font-mono">
                    Citation Verified
                  </span>
                </div>

                <div className="text-stone-800 leading-relaxed mb-2">
                  <strong className="text-stone-900">Reviewer (Gatekeeper): </strong>
                  {att.remarks}
                </div>

                <div className="text-stone-700 bg-white/80 p-2 rounded border border-stone-200 font-mono text-[11px] mb-2">
                  <span className="text-stone-500">Citations: </span>
                  {att.citations.join(' | ')}
                </div>

                <div className="text-stone-800 pt-1 border-t border-stone-200/60 flex items-start gap-1.5">
                  <Wrench className="w-3.5 h-3.5 text-stone-500 mt-0.5 shrink-0" />
                  <div>
                    <strong className="text-stone-900">Debugger (Mechanic): </strong>
                    <span className="text-stone-700">{att.debuggerAction}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Hard Halt Alert (If Attempt 5 reached without 5/5) */}
          {isHalted && (
            <div className="p-4 rounded-lg bg-red-950 text-red-100 border border-red-800 space-y-2">
              <div className="flex items-center gap-2 font-bold text-red-200 text-xs">
                <XCircle className="w-4 h-4 text-red-400" />
                <span>AGENT FAILURE REPORT (Hard Halt Triggered at Attempt 5)</span>
              </div>
              <p className="text-xs text-red-300 leading-relaxed">
                The patch loop reached the non-negotiable 5-attempt ceiling without securing a 5/5 Gatekeeper approval. Execution is halted. Token burn has been terminated.
              </p>
              <div className="p-2.5 bg-red-900/60 rounded text-[11px] font-mono text-red-200 border border-red-800/80">
                <div>Bottleneck: Deterministic crate lot hashing across unsynchronized offline devices.</div>
                <div>Action Required: Human Systems Architect intervention required to redesign cryptographic entropy source.</div>
              </div>
            </div>
          )}

          {/* Human Approval Required Gate */}
          {needsHumanApproval && (
            <div className="p-4 rounded-lg bg-amber-50 border border-amber-300 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                <AlertTriangle className="w-4 h-4 text-amber-700" />
                <span>Human Approval Gate Required</span>
              </div>
              <p className="text-xs text-amber-950">
                {currentScore === 4
                  ? 'Score is 4/5 (Conditionally Approved with documented low-severity issues). Rule 5 & 6 require affirmative human sign-off before merge.'
                  : 'Score is 5/5, but this task modifies payment rails/webhooks. High-risk path override enforces mandatory human confirmation.'}
              </p>

              {!humanApproved ? (
                <button
                  id="btn-confirm-human-approval"
                  onClick={() => setHumanApproved(true)}
                  className="flex items-center gap-2 px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-lg shadow-sm"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Affirm Human Approval to Merge</span>
                </button>
              ) : (
                <div className="p-2 bg-emerald-100 border border-emerald-300 rounded text-xs text-emerald-900 font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span>
                    Confirmed: Human Operator approved merge into default branch (Audit logged).
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Auto-Merge Approved */}
          {isFinished && currentScore === 5 && !scenario.isHighRiskPath && (
            <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-lg text-xs text-emerald-950 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <div>
                <strong className="text-emerald-900">5/5 Code-Review Approved: </strong>
                All tests pass. No critical/high risks. Automated PR merge permitted into dev.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
