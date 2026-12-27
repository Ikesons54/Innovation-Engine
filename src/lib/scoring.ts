import type {
  AnswerPoints,
  AuditInput,
  AuditResult,
  CriterionKey,
  CriterionResult,
  Verdict,
} from '../types';

export interface GuidedQuestion {
  question: string;
  options: [string, string, string]; // 0, 1, 2 points
}

export interface CriterionDef {
  key: CriterionKey;
  label: string;
  plain: string;
  questions: [GuidedQuestion, GuidedQuestion, GuidedQuestion];
  weakAction: string;
  killLine: string;
}

export const CRITERIA: CriterionDef[] = [
  {
    key: 'painFrequency',
    label: 'Pain Frequency',
    plain: 'How often does this hurt, and how badly when it does?',
    questions: [
      {
        question: 'How often does the buyer hit this problem?',
        options: ['Rarely / once a year', 'Monthly or weekly', 'Daily or every transaction'],
      },
      {
        question: 'What happens if they ignore it?',
        options: ['Minor inconvenience', 'Lost time or money', 'Penalty, lost sales, or business stops'],
      },
      {
        question: 'Is the pain getting worse or deadline-driven?',
        options: ['No — stable or shrinking', 'Growing slowly', 'Yes — a deadline or enforcement date exists'],
      },
    ],
    weakAction: 'Shadow 5 buyers for a week and count how often the problem actually occurs before building anything.',
    killLine: 'Kill if buyers hit the problem less than monthly and nothing bad happens when they ignore it.',
  },
  {
    key: 'wtpEvidence',
    label: 'Willingness-to-Pay Evidence',
    plain: 'Proof people already pay — not opinions that they might.',
    questions: [
      {
        question: 'Do buyers already pay for a workaround (staff time, fees, tools, penalties)?',
        options: ['No — it costs them nothing', 'Yes — time, but no cash', 'Yes — cash leaves the business today'],
      },
      {
        question: 'Have you seen proof of that spend (invoice, receipt, price list, penalty notice)?',
        options: ['No proof seen', 'Heard it in interviews', 'Seen the document or payment'],
      },
      {
        question: 'Has anyone committed to your price?',
        options: ['Nobody asked yet', 'Verbal yes / waitlist', 'Signed LOI, deposit, or paid pilot'],
      },
    ],
    weakAction: 'Ask 10 buyers what they spent on the workaround last month and request to see one invoice or receipt.',
    killLine: 'Kill if nobody spends cash on the workaround today and nobody commits after a direct price ask.',
  },
  {
    key: 'infrastructureFeasibility',
    label: 'Infrastructure Feasibility',
    plain: 'Can this actually run on Ghana/UAE rails — MoMo, WhatsApp, patchy connectivity, existing systems?',
    questions: [
      {
        question: 'Does the core workflow depend on systems you do not control (bank APIs, government portals, telco access)?',
        options: ['Yes — blocked without them', 'Partly — manual fallback exists', 'No — you can ship with tools you control'],
      },
      {
        question: 'Can the buyer use it with the phone, connectivity and payment method they already have?',
        options: ['Needs new hardware or habits', 'Works with some training', 'Works on WhatsApp / MoMo / browser they already use'],
      },
      {
        question: 'Can a useful v1 be built and supported by a small team in weeks, not quarters?',
        options: ['No — large platform first', 'Yes, with hard scope cuts', 'Yes — narrow v1 is obvious'],
      },
    ],
    weakAction: 'Write the v1 that works with a spreadsheet, WhatsApp and manual steps behind the scenes. If that is impossible, re-scope.',
    killLine: 'Kill if v1 needs a partner API, licence or hardware rollout you cannot get within one quarter.',
  },
  {
    key: 'competitiveGap',
    label: 'Competitive Gap',
    plain: 'Why would a buyer switch from what they use today — including doing nothing?',
    questions: [
      {
        question: 'What do buyers use today?',
        options: ['A good product they like', 'Spreadsheets, WhatsApp, paper, or a hated tool', 'Nothing — and they feel the gap'],
      },
      {
        question: 'Is there a wedge incumbents ignore (language, MoMo, offline, price, local compliance)?',
        options: ['No clear wedge', 'Possible wedge, unproven', 'Clear local wedge you can name'],
      },
      {
        question: 'Could a big platform copy this as a free feature within a year?',
        options: ['Easily — and they might', 'Possibly, but slowly', 'Unlikely — too local, regulated, or service-heavy'],
      },
    ],
    weakAction: 'List the buyer’s real alternatives (including Excel and “my nephew”) and write the one sentence why you win.',
    killLine: 'Kill if buyers are happy with a current tool and you cannot name a local wedge.',
  },
  {
    key: 'complianceSimplicity',
    label: 'Compliance Simplicity',
    plain: 'Licences, tax, data and sector rules between you and charging money.',
    questions: [
      {
        question: 'Does selling this need a licence or regulator approval (payments, health, finance, education)?',
        options: ['Yes — licence first', 'Partner or registration needed', 'No — ordinary business registration'],
      },
      {
        question: 'Will you hold sensitive data (money, health, IDs, children, location)?',
        options: ['Yes — high-risk data', 'Some personal data', 'Business data only'],
      },
      {
        question: 'Are the rules clear and stable enough to price the risk?',
        options: ['Unclear or changing fast', 'Clear, but paperwork-heavy', 'Clear and light'],
      },
    ],
    weakAction: 'Get one written answer from a local lawyer/accountant on licence and data duties before charging anyone.',
    killLine: 'Kill (or park) if a licence you cannot obtain is required before the first paying customer.',
  },
  {
    key: 'distributionAccess',
    label: 'Distribution Access',
    plain: 'Can you reach the first 50 buyers without buying ads you cannot afford?',
    questions: [
      {
        question: 'Can you name where the first 50 buyers physically or digitally gather?',
        options: ['No — “everyone” is the market', 'A broad channel (social ads)', 'Specific groups, associations, markets, or partners'],
      },
      {
        question: 'Do you have a warm route in (community, partner, existing clients, WhatsApp groups)?',
        options: ['Cold start', 'Weak ties', 'Yes — people who will take the meeting'],
      },
      {
        question: 'Will buyers plausibly refer or be visible to each other (same market, trade, estate, profession)?',
        options: ['Invisible, isolated buyers', 'Some clustering', 'Dense network — one win sells the next'],
      },
    ],
    weakAction: 'Name 20 specific buyers and the exact message/channel for each. If you cannot, distribution is the product problem.',
    killLine: 'Kill if you cannot name 20 reachable buyers and a channel that costs near zero.',
  },
];

export const emptyAnswers = (): AuditInput['answers'] => ({
  painFrequency: [null, null, null],
  wtpEvidence: [null, null, null],
  infrastructureFeasibility: [null, null, null],
  competitiveGap: [null, null, null],
  complianceSimplicity: [null, null, null],
  distributionAccess: [null, null, null],
});

export function pointsToScore(points: number): number {
  // 0..6 guided points -> 1..5 criterion score. Transparent, no hidden weighting.
  return Math.max(1, Math.min(5, Math.round(1 + (points * 4) / 6)));
}

function criterionResult(def: CriterionDef, answers: (AnswerPoints | null)[]): CriterionResult {
  const points = answers.reduce<number>((sum, a) => sum + (a ?? 0), 0);
  const reasons = def.questions.map((q, i) => answers[i] === null ? `${q.question} → not answered yet (0/2)` : `${q.question} → ${q.options[answers[i] as AnswerPoints]} (${answers[i]}/2)`);
  return { key: def.key, label: def.label, points, score: pointsToScore(points), reasons };
}

export function sourceCount(input: AuditInput): number {
  const urls = new Set<string>();
  for (const line of input.sourceLinks.split('\n')) {
    try {
      const u = new URL(line.trim());
      if (u.protocol === 'http:' || u.protocol === 'https:') urls.add(u.href);
    } catch { /* not a URL */ }
  }
  return urls.size;
}

export function evidenceAssessment(input: AuditInput): {
  grade: AuditResult['evidenceGrade'];
  reasons: string[];
  confidence: AuditResult['confidence'];
} {
  const sources = sourceCount(input);
  const reasons: string[] = [];
  let points = 0;
  if (sources >= 3) { points += 2; reasons.push(`${sources} source links attached.`); }
  else if (sources >= 1) { points += 1; reasons.push(`${sources} source link attached.`); }
  else reasons.push('No source links — claims are currently unreferenced.');

  if (input.interviewsDone >= 10) { points += 2; reasons.push(`${input.interviewsDone} buyer interviews recorded.`); }
  else if (input.interviewsDone >= 3) { points += 1; reasons.push(`${input.interviewsDone} buyer interviews recorded.`); }
  else reasons.push(`Only ${input.interviewsDone} buyer interviews recorded — talk to buyers before trusting this score.`);

  if (input.paidEvidence === 'paid') { points += 3; reasons.push('Paid pilot / deposit evidence — strongest signal.'); }
  else if (input.paidEvidence === 'loi') { points += 2; reasons.push('Signed LOI evidence.'); }
  else if (input.paidEvidence === 'verbal') { points += 1; reasons.push('Verbal commitment only — cheap talk until money moves.'); }
  else reasons.push('No commitment evidence yet.');

  if (input.evidenceNotes.trim().length >= 80) { points += 1; reasons.push('Evidence notes are substantive.'); }
  else reasons.push('Evidence notes are thin — write what you saw, who said it, and when.');

  const grade = points >= 7 ? 'A' : points >= 5 ? 'B' : points >= 3 ? 'C' : 'D';
  const confidence = grade === 'A' || grade === 'B' ? 'High' : grade === 'C' ? 'Medium' : 'Low';
  return { grade, reasons, confidence };
}

export function scoreAudit(input: AuditInput): AuditResult {
  const criteria = CRITERIA.map((def) => criterionResult(def, input.answers[def.key]));
  const total = criteria.reduce((sum, c) => sum + c.score, 0);
  const weakest = [...criteria].sort((a, b) => a.score - b.score || a.points - b.points).slice(0, 2);
  const evidence = evidenceAssessment(input);
  const anyOne = criteria.filter((c) => c.score <= 1);
  const anyTwoOrLess = criteria.filter((c) => c.score <= 2);

  let verdict: Verdict;
  const verdictReasons: string[] = [`Total ${total}/30 (pass bar 24/30, no criterion below 3, evidence grade B or better).`];

  if (total < 18 || anyOne.length > 0) {
    verdict = 'Kill';
    if (total < 18) verdictReasons.push('Below 18/30 — the structure is not there. Killing now is the cheap outcome.');
    if (anyOne.length > 0)
      verdictReasons.push(`Fatal weakness: ${anyOne.map((c) => c.label).join(', ')} scored 1/5. One broken leg kills the venture.`);
  } else if (total >= 24 && anyTwoOrLess.length === 0 && (evidence.grade === 'A' || evidence.grade === 'B')) {
    verdict = 'Build-ready';
    verdictReasons.push('Clears the bar with no weak leg and evidence strong enough to trust the score.');
    verdictReasons.push('Build-ready means build the narrow v1 — not the platform. Keep the kill criteria armed.');
  } else {
    verdict = 'Validate first';
    if (total >= 24 && evidence.grade !== 'A' && evidence.grade !== 'B')
      verdictReasons.push(`Score clears 24 but evidence grade is ${evidence.grade} — a high score on thin evidence is a guess, not a green light.`);
    if (anyTwoOrLess.length > 0)
      verdictReasons.push(`Weak leg(s): ${anyTwoOrLess.map((c) => `${c.label} ${c.score}/5`).join(', ')}. Fix or disprove these first.`);
    if (total >= 18 && total < 24)
      verdictReasons.push('In the 18–23 band: real enough to test, not strong enough to build on faith.');
  }

  const killCriteria = weakest.map((c) => CRITERIA.find((d) => d.key === c.key)!.killLine);
  const nextActions =
    verdict === 'Kill'
      ? [
          'Write down what would have to change for this to live again, then park it. Do not build.',
          ...weakest.map((c) => CRITERIA.find((d) => d.key === c.key)!.weakAction),
        ]
      : verdict === 'Build-ready'
        ? [
            'Scope the narrowest v1 that charges the economic buyer, and set a 4-week ship date.',
            'Pre-sell to the buyers who gave commitment evidence before writing platform code.',
            ...weakest.map((c) => CRITERIA.find((d) => d.key === c.key)!.weakAction),
          ]
        : [
            'Run the 14-day validation sprint generated from this audit — interviews first, landing/WhatsApp test second, price ask last.',
            ...weakest.map((c) => CRITERIA.find((d) => d.key === c.key)!.weakAction),
          ];

  return {
    criteria,
    total,
    verdict,
    verdictReasons,
    weakest,
    killCriteria,
    nextActions,
    answered: Object.values(input.answers).flat().filter((a) => a !== null).length,
    evidenceGrade: evidence.grade,
    evidenceReasons: evidence.reasons,
    confidence: evidence.confidence,
  };
}
