import { describe, expect, it } from 'vitest';
import { pointsToScore, scoreAudit } from './scoring';
import { blankInput, generateSprint, planMarkdown, newEvaluation, sprintVerdict, emptyTracker } from './engine';
import type { AuditInput } from '../types';

const strong = (): AuditInput => ({
  ...blankInput(),
  ideaName: 'Strong idea',
  economicBuyer: 'SME owner',
  problem: 'Daily painful problem',
  evidenceNotes: 'Interviewed owners, saw invoices for the workaround, two deposits paid in December 2026.',
  sourceLinks: 'https://example.com/a\nhttps://example.com/b\nhttps://example.com/c',
  interviewsDone: 12,
  paidEvidence: 'paid',
  answers: {
    painFrequency: [2, 2, 2],
    wtpEvidence: [2, 2, 2],
    infrastructureFeasibility: [2, 2, 1],
    competitiveGap: [2, 2, 1],
    complianceSimplicity: [2, 2, 2],
    distributionAccess: [2, 2, 1],
  },
});

describe('pointsToScore', () => {
  it('maps 0..6 guided points to 1..5', () => {
    expect([0, 1, 2, 3, 4, 5, 6].map(pointsToScore)).toEqual([1, 2, 2, 3, 4, 4, 5]);
  });
});

describe('scoreAudit', () => {
  it('kills a blank idea', () => {
    const r = scoreAudit(blankInput());
    expect(r.total).toBe(6);
    expect(r.verdict).toBe('Kill');
    expect(r.evidenceGrade).toBe('D');
  });

  it('marks a strong, well-evidenced idea build-ready', () => {
    const r = scoreAudit(strong());
    expect(r.total).toBeGreaterThanOrEqual(24);
    expect(r.verdict).toBe('Build-ready');
    expect(r.evidenceGrade).toBe('A');
    expect(r.confidence).toBe('High');
  });

  it('refuses build-ready on thin evidence even with a high score', () => {
    const input = { ...strong(), evidenceNotes: '', sourceLinks: '', interviewsDone: 0, paidEvidence: 'none' as const };
    const r = scoreAudit(input);
    expect(r.total).toBeGreaterThanOrEqual(24);
    expect(r.verdict).toBe('Validate first');
    expect(r.evidenceGrade).toBe('D');
  });

  it('kills on a single fatal criterion', () => {
    const input = strong();
    input.answers = { ...input.answers, complianceSimplicity: [0, 0, 0] };
    const r = scoreAudit(input);
    expect(r.verdict).toBe('Kill');
    expect(r.weakest[0].key).toBe('complianceSimplicity');
  });

  it('is deterministic', () => {
    expect(scoreAudit(strong())).toEqual(scoreAudit(strong()));
  });
});

describe('sprint + export', () => {
  it('generates a 14-day sprint', () => {
    const input = strong();
    const tasks = generateSprint(input, scoreAudit(input));
    expect(tasks).toHaveLength(14);
    expect(tasks.map((t) => t.day)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]);
  });

  it('computes pass/fail from tracker counts', () => {
    expect(sprintVerdict(emptyTracker()).status).toBe('Not started');
    expect(
      sprintVerdict({ interviewsDone: 12, problemConfirmed: 9, priceAccepted: 4, commitments: 2, channelReplies: 20 }).status,
    ).toBe('Pass');
    expect(
      sprintVerdict({ interviewsDone: 15, problemConfirmed: 3, priceAccepted: 0, commitments: 0, channelReplies: 2 }).status,
    ).toBe('Fail');
  });

  it('exports a PLAN.md containing score, verdict and kill criteria', () => {
    const md = planMarkdown(newEvaluation(strong()));
    expect(md).toContain('Strong idea');
    expect(md).toContain('Verdict: Build-ready');
    expect(md).toContain('Kill criteria');
    expect(md).toContain('info@fwxplus.com');
  });
});

import { validateEvaluations } from './engine';

describe('regression: data integrity (Testing review B1-B3)', () => {
  it('blank audit is provisional: 0/18 answered', () => {
    expect(scoreAudit(blankInput()).answered).toBe(0);
  });
  it('malformed imports are sanitised, deduped, never crash scoring', () => {
    const clean = validateEvaluations([
      { id: 'x', input: { ideaName: 'Broken' } },
      { id: 'x', input: { ideaName: 'Dupe' } },
      null, 'junk', { input: null },
    ]);
    expect(clean).toHaveLength(1);
    expect(() => scoreAudit(clean[0].input)).not.toThrow();
    expect(clean[0].sprintTasks).toHaveLength(14);
  });
  it('duplicate source URLs count once', () => {
    const input = { ...blankInput(), sourceLinks: 'https://example.com/a\nhttps://example.com/a\nhttps://example.com/a' };
    expect(scoreAudit(input).evidenceReasons.join(' ')).toContain('1 source link');
  });
});
