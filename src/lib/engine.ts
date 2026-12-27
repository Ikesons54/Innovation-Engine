import type { AuditInput, AuditResult, Evaluation, SprintTask, SprintTracker } from '../types';
import { emptyAnswers, scoreAudit } from './scoring';

export const STORAGE_KEY = 'fwxplus-innovation-engine-v1';

export function uid(): string {
  return Math.random().toString(36).slice(2, 9) + Date.now().toString(36);
}

export function blankInput(): AuditInput {
  return {
    ideaName: '',
    market: 'Ghana',
    sector: '',
    economicBuyer: '',
    problem: '',
    currentWorkaround: '',
    workaroundCost: '',
    proposedPrice: '',
    evidenceNotes: '',
    sourceLinks: '',
    distributionChannel: '',
    interviewsDone: 0,
    paidEvidence: 'none',
    answers: emptyAnswers(),
  };
}

export const sampleInput = (): AuditInput => ({
  ideaName: 'SAMPLE — MoMo reconciliation for Accra retailers',
  market: 'Ghana',
  sector: 'Retail operations',
  economicBuyer: 'Owner of a shop taking 50+ MoMo payments a day',
  problem: 'Payments arrive on personal numbers; matching them to sales at close of day takes staff time and causes disputes.',
  currentWorkaround: 'Screenshots in WhatsApp + a notebook checked at night',
  workaroundCost: 'About 1 staff-hour a day (sample figure — replace with your evidence)',
  proposedPrice: 'GH₵120/month (sample launch price)',
  evidenceNotes:
    'SAMPLE DATA — labelled example only, not research. Replace with: who you interviewed, what they showed you, dates, and exact spend on the workaround.',
  sourceLinks: '',
  distributionChannel: 'Market associations and WhatsApp groups of shop owners',
  interviewsDone: 0,
  paidEvidence: 'none',
  answers: {
    painFrequency: [2, 1, 1],
    wtpEvidence: [1, 0, 0],
    infrastructureFeasibility: [1, 2, 2],
    competitiveGap: [1, 2, 1],
    complianceSimplicity: [2, 1, 2],
    distributionAccess: [2, 1, 2],
  },
});

export function generateSprint(input: AuditInput, result: AuditResult): SprintTask[] {
  const buyer = input.economicBuyer || 'the economic buyer';
  const channel = input.distributionChannel || 'your named channel';
  const price = input.proposedPrice || 'your proposed price';
  const weak = result.weakest.map((w) => w.label).join(' and ');
  const rows: [number, string, string][] = [
    [1, 'Write the one-page hypothesis', `Buyer: ${buyer}. Problem, workaround, price (${price}), and the kill criteria from this audit. No building.`],
    [2, 'Build the interview list', `Name 20 reachable buyers via ${channel}. Counts only in this app — do not store customer names or phone numbers here.`],
    [3, 'Interview batch 1 (5 buyers)', 'Ask about the last time the problem happened and what it cost. Do not pitch. Record counts in the tracker.'],
    [4, 'Interview batch 2 (5 buyers)', 'Ask to see proof of workaround spend: invoice, receipt, fee, or staff time. Note what you actually saw.'],
    [5, `Attack the weakest leg: ${weak}`, 'Run the cheapest test that could kill this idea: interview buyers specifically about this weakness and record what would change your mind.'],
    [6, 'Landing / WhatsApp test', 'One page or WhatsApp message with the problem, the offer, and the price. Measure replies, not likes.'],
    [7, 'Rest / review evidence', 'Re-score the audit with what you learned. If evidence grade is still D, the sprint is not working.'],
    [8, 'Concierge test', 'Deliver the outcome manually for 2–3 buyers (spreadsheet + WhatsApp behind the scenes). Charge or get a deposit.'],
    [9, 'Pricing test', `Ask directly for ${price}. A verbal yes is not evidence; a deposit, LOI, or paid pilot is.`],
    [10, 'Interview batch 3 (5 buyers)', 'Fill gaps: buyers who said no are the most valuable interviews. Record why.'],
    [11, 'Channel test', `Push the offer through ${channel} once, properly. Count qualified replies in the tracker.`],
    [12, 'Compliance check', 'One written answer on licence, tax and data duties for this exact offer before charging at scale.'],
    [13, 'Re-score and decide', 'Update answers honestly, re-run the audit, and compare against the kill criteria.'],
    [14, 'Decision day', 'Kill, validate another sprint, or build the narrow v1. Write the decision and date in the exported PLAN.md.'],
  ];
  return rows.map(([day, title, detail]) => ({ id: uid() + day, day, title, detail, done: false }));
}

export const emptyTracker = (): SprintTracker => ({
  interviewsDone: 0,
  problemConfirmed: 0,
  priceAccepted: 0,
  commitments: 0,
  channelReplies: 0,
});

export interface SprintVerdict {
  status: 'Not started' | 'In progress' | 'Pass' | 'Fail';
  lines: string[];
}

export function sprintVerdict(t: SprintTracker): SprintVerdict {
  const lines: string[] = [];
  const interviewTarget = 15;
  const confirmed = Math.min(t.problemConfirmed, t.interviewsDone);
  const confirmRate = t.interviewsDone > 0 ? confirmed / t.interviewsDone : 0;
  lines.push(`Interviews: ${t.interviewsDone}/${interviewTarget} target.`);
  lines.push(
    t.interviewsDone > 0
      ? `Problem confirmed by ${confirmed} (${Math.round(confirmRate * 100)}% — pass needs ≥60% of ≥10 interviews).`
      : 'Problem confirmation: no interviews yet.',
  );
  lines.push(`Price accepted: ${t.priceAccepted} (pass needs ≥3). Commitments (LOI/deposit/paid): ${t.commitments} (pass needs ≥2).`);
  lines.push(`Qualified channel replies: ${t.channelReplies} (signal only — replies are not revenue).`);

  if (t.interviewsDone === 0 && t.commitments === 0) return { status: 'Not started', lines };
  const pass = t.interviewsDone >= 10 && confirmRate >= 0.6 && t.priceAccepted >= 3 && t.commitments >= 2;
  if (pass) return { status: 'Pass', lines: [...lines, 'Sprint passed its thresholds. Re-score the audit; build only the narrow v1.'] };
  const fail = t.interviewsDone >= 15 && (confirmRate < 0.4 || t.commitments === 0);
  if (fail)
    return {
      status: 'Fail',
      lines: [...lines, 'Sprint failed: buyers did not confirm the pain or commit. Kill or pivot — do not build on hope.'],
    };
  return { status: 'In progress', lines };
}

export function newEvaluation(input: AuditInput, sample = false): Evaluation {
  const result = scoreAudit(input);
  const now = new Date().toISOString();
  return {
    id: uid(),
    createdAt: now,
    updatedAt: now,
    sample,
    input,
    sprintTasks: generateSprint(input, result),
    tracker: emptyTracker(),
  };
}

const CRITERION_KEYS = [
  'painFrequency', 'wtpEvidence', 'infrastructureFeasibility',
  'competitiveGap', 'complianceSimplicity', 'distributionAccess',
] as const;

/** Validate/sanitise one stored or imported evaluation. Returns null if unusable. */
export function validateEvaluation(raw: unknown): Evaluation | null {
  if (!raw || typeof raw !== 'object') return null;
  const ev = raw as Partial<Evaluation>;
  if (!ev.input || typeof ev.input !== 'object') return null;
  const base = blankInput();
  const input: AuditInput = { ...base, ...(ev.input as AuditInput) };
  const answers = { ...emptyAnswers() };
  for (const key of CRITERION_KEYS) {
    const arr = (ev.input as AuditInput).answers?.[key];
    if (Array.isArray(arr)) {
      answers[key] = [0, 1, 2].map((i) =>
        arr[i] === 0 || arr[i] === 1 || arr[i] === 2 ? arr[i] : null,
      ) as AuditInput['answers'][typeof key];
    }
  }
  input.answers = answers;
  input.interviewsDone = Math.max(0, Math.floor(Number(input.interviewsDone) || 0));
  const result = scoreAudit(input);
  const tasks = Array.isArray(ev.sprintTasks) && ev.sprintTasks.length
    ? ev.sprintTasks.filter((t) => t && typeof t.title === 'string').map((t) => ({
        id: String(t.id ?? uid()), day: Number(t.day) || 1, title: t.title,
        detail: String(t.detail ?? ''), done: Boolean(t.done),
      }))
    : generateSprint(input, result);
  const tr = (ev.tracker ?? {}) as Partial<Evaluation['tracker']>;
  const num = (v: unknown) => Math.max(0, Math.floor(Number(v) || 0));
  return {
    id: typeof ev.id === 'string' && ev.id ? ev.id : uid(),
    createdAt: typeof ev.createdAt === 'string' ? ev.createdAt : new Date().toISOString(),
    updatedAt: typeof ev.updatedAt === 'string' ? ev.updatedAt : new Date().toISOString(),
    sample: Boolean(ev.sample),
    input,
    sprintTasks: tasks,
    tracker: {
      interviewsDone: num(tr.interviewsDone), problemConfirmed: num(tr.problemConfirmed),
      priceAccepted: num(tr.priceAccepted), commitments: num(tr.commitments),
      channelReplies: num(tr.channelReplies),
    },
  };
}

export function validateEvaluations(raw: unknown): Evaluation[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: Evaluation[] = [];
  for (const item of raw) {
    const ev = validateEvaluation(item);
    if (ev && !seen.has(ev.id)) { seen.add(ev.id); out.push(ev); }
  }
  return out;
}

export function loadEvaluations(): Evaluation[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return validateEvaluations(JSON.parse(raw));
  } catch {
    // Preserve the corrupt payload for recovery instead of overwriting it.
    try { if (raw) localStorage.setItem(STORAGE_KEY + '-corrupt-backup', raw); } catch { /* ignore */ }
    return [];
  }
}

/** Returns false when storage is full/blocked so the UI can warn honestly. */
export function saveEvaluations(list: Evaluation[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

export function download(filename: string, content: string, type = 'text/plain'): void {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function planMarkdown(ev: Evaluation): string {
  const { input } = ev;
  const r = scoreAudit(input);
  const sv = sprintVerdict(ev.tracker);
  const sources = input.sourceLinks.split('\n').map((s) => s.trim()).filter(Boolean);
  return `# PLAN.md — ${input.ideaName || 'Untitled idea'}

Generated by FWXplus Innovation Engine on ${new Date().toISOString().slice(0, 10)}.
${ev.sample ? '\n> SAMPLE DATA — labelled example. Replace every field with your own evidence.\n' : ''}
## 1. One-line summary
${input.problem || '(problem not written yet)'}

## 2. Market & buyer
- Market: ${input.market}
- Sector: ${input.sector || '—'}
- Economic buyer: ${input.economicBuyer || '—'}
- Distribution channel: ${input.distributionChannel || '—'}

## 3. Current workaround & its cost
- Workaround: ${input.currentWorkaround || '—'}
- Cost of workaround: ${input.workaroundCost || '—'}
- Proposed price: ${input.proposedPrice || '—'}

## 4. Evidence (grade ${r.evidenceGrade}, confidence ${r.confidence})
${input.evidenceNotes || '(no evidence notes yet)'}

- Interviews recorded: ${input.interviewsDone}
- Commitment evidence: ${input.paidEvidence}
${sources.length ? `\nSources:\n${sources.map((s) => `- ${s}`).join('\n')}` : '\nSources: none attached yet.'}
${r.evidenceReasons.map((x) => `- ${x}`).join('\n')}

## 5. Six-criterion score — ${r.total}/30
${r.criteria.map((c) => `- ${c.label}: ${c.score}/5 (${c.points}/6 guided points)`).join('\n')}

Pass bar: 24/30, no criterion below 3, evidence grade B or better.
(This is the Innovation Engine product rubric. FWXplus HQ uses a separate internal standard.)

## 6. Verdict: ${r.verdict}
${r.verdictReasons.map((x) => `- ${x}`).join('\n')}

## 7. Kill criteria
${r.killCriteria.map((x) => `- ${x}`).join('\n')}

## 8. Next actions
${r.nextActions.map((x) => `- ${x}`).join('\n')}

## 9. 14-day validation sprint — status: ${sv.status}
${ev.sprintTasks.map((t) => `- [${t.done ? 'x' : ' '}] Day ${t.day}: ${t.title} — ${t.detail}`).join('\n')}

Tracker (counts only, no customer PII):
${sv.lines.map((x) => `- ${x}`).join('\n')}

## 10. Decision
DECISION: ${r.verdict === 'Kill' ? 'KILL_OR_PARK' : r.verdict === 'Build-ready' ? 'BUILD_NARROW_V1' : 'VALIDATE_FIRST'}
CONFIDENCE: ${r.confidence.toUpperCase()}
EVIDENCE GRADE: ${r.evidenceGrade}
HUMAN APPROVAL: REQUIRED before spend, launch, or public claims.

---
FWXplus (Frameworks x+) — Analyze. Structure. Execute. — info@fwxplus.com — https://fwxplus.com
`;
}
