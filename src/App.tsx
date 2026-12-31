import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight, Ban, BookOpen, CalendarDays, Check, ChevronDown, Coins, Download,
  FlaskConical, Gauge, Mail, MapPin, Pencil, Plus, Printer, Rocket, ShieldCheck,
  Target, Trash2, Upload, Users,
} from 'lucide-react';
import type { AnswerPoints, AuditInput, CriterionKey, Evaluation, Market } from './types';
import { CRITERIA, scoreAudit } from './lib/scoring';
import {
  blankInput, download, loadEvaluations, newEvaluation, planMarkdown,
  sampleInput, saveEvaluations, sprintVerdict, validateEvaluations,
} from './lib/engine';
import { OPPORTUNITIES } from './data/opportunities';
import LogoMark from './components/LogoMark';

export const BUILD = '1.01';

type View = 'home' | 'audit' | 'saved' | 'sprint' | 'opps';

const CONTACT = 'info@fwxplus.com';
const mailto = (subject: string, body: string) =>
  `mailto:${CONTACT}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <LogoMark size={42} />
      <div className="leading-tight">
        <p className="font-display text-lg font-bold tracking-tight">Innovation Engine</p>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sage">Frameworks x+ · FWXplus</p>
      </div>
    </div>
  );
}

function VerdictBadge({ verdict }: { verdict: string }) {
  const style =
    verdict === 'Build-ready'
      ? 'bg-gold text-ink'
      : verdict === 'Kill'
        ? 'bg-clay text-white'
        : 'border border-gold text-goldsoft';
  const Icon = verdict === 'Build-ready' ? Rocket : verdict === 'Kill' ? Ban : FlaskConical;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ${style}`}>
      <Icon size={15} aria-hidden /> {verdict}
    </span>
  );
}

function ScoreBar({ score }: { score: number }) {
  return (
    <div className="flex gap-1" aria-label={`Score ${score} of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={`h-2 w-7 rounded-full ${i <= score ? (score <= 2 ? 'bg-clay' : 'bg-gold') : 'bg-line'}`} />
      ))}
    </div>
  );
}

const PRICING = [
  {
    name: 'Free Audit',
    gh: 'GH₵0',
    ae: 'AED 0',
    blurb: 'Everything on this page today. No account, no card.',
    features: ['Unlimited idea audits on this device', 'Six-criterion score + evidence grade', '14-day validation sprint planner', 'Export PLAN.md + JSON', 'Opportunity Library with sources'],
    cta: 'Start a free audit',
    action: 'audit' as View,
  },
  {
    name: 'Pro',
    gh: 'GH₵149/mo',
    ae: 'AED 79/mo',
    blurb: 'Launch pricing. For founders validating seriously, every month.',
    features: ['Cloud sync across phone + laptop (coming with Supabase)', 'Guided evidence reviews by the FWXplus team', 'Sprint reminders on WhatsApp', 'Compare unlimited ventures side by side', 'Priority support from FWXplus'],
    cta: 'Join Pro waitlist',
    subject: 'Innovation Engine Pro waitlist',
  },
  {
    name: 'Team',
    gh: 'GH₵449/mo',
    ae: 'AED 229/mo',
    blurb: 'Launch pricing. For small teams and venture studios.',
    features: ['Shared workspace for your team', 'Portfolio view: kill / validate / build board', 'Monthly portfolio review with FWXplus', 'Custom criteria for your sector', 'Onboarding for your team'],
    cta: 'Talk to FWXplus',
    subject: 'Innovation Engine Team plan',
  },
];

const FAQ: [string, string][] = [
  ['Is this an AI idea generator?', 'No. There is no AI verdict and no simulated research. You answer guided questions, attach your evidence, and a transparent formula scores it. The engine’s job is to kill weak ideas early — including, sometimes, yours.'],
  ['Where is my data stored?', 'In v1, on your device only (browser localStorage). Nothing is sent to FWXplus. Export JSON to back up or move devices. Cloud sync with Supabase is on the roadmap; the schema already ships in the repo.'],
  ['What does 24/30 mean?', 'The pass bar: total at least 24/30, no criterion below 3/5, and evidence grade B or better. A high score on thin evidence returns “Validate first”, never “Build-ready”.'],
  ['Why Ghana and UAE?', 'That is where FWXplus builds. The questions are tuned for MoMo, WhatsApp-first distribution, AED/GH₵ pricing, and the compliance realities of both markets.'],
  ['Can I pay today?', 'The Free Audit is live now. Pro and Team are launch-priced and waitlist-only while we finish accounts and payments (Paystack for Ghana, Stripe for UAE). Email us and we will onboard you manually — no fake checkout.'],
  ['Who is behind this?', 'Frameworks x+ (FWXplus) — “Analyze. Structure. Execute.” A Ghana/UAE venture and client-services company. Contact: info@fwxplus.com · fwxplus.com.'],
];

function Landing({ loadSample, newAudit }: { loadSample: () => void; newAudit: () => void }) {
  return (
    <div>
      <section className="texture border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:pt-24">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-sage">
            <MapPin size={13} aria-hidden /> Ghana + UAE · Evidence-first venture validation
          </p>
          <h1 className="hero-rise max-w-3xl font-display text-5xl font-bold leading-[1.02] tracking-tight md:text-7xl">
            Kill weak ideas early. <span className="text-goldsoft">Validate before you build.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/80">
            Most ventures don’t die from bad code. They die from building something nobody pays for.
            The Innovation Engine scores your idea on six hard criteria, grades your evidence separately,
            and turns the result into a 14-day validation sprint — before you spend a cedi or a dirham on building.
          </p>
          <div className="hero-rise-2 mt-9 flex flex-wrap gap-3">
            <button className="btn-gold" onClick={newAudit}>
              Audit my idea — free <ArrowRight size={18} aria-hidden />
            </button>
            <button className="btn-ghost" onClick={loadSample}>See a labelled sample</button>
          </div>
          <p className="mt-5 text-sm text-sage">
            No account. No card. Your data stays on your device. Analyze. Structure. Execute.
          </p>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {[
              [Gauge, 'A score you can argue with', '18 guided questions across Pain, Willingness-to-Pay, Feasibility, Competitive Gap, Compliance and Distribution. Every point is explained — no black box.'],
              [ShieldCheck, 'Evidence graded separately', 'A 27/30 on zero interviews is a guess. The engine says so: evidence grade A–D and confidence sit next to every score.'],
              [CalendarDays, 'A sprint, not a report', 'Fourteen days of interviews, channel tests and a direct price ask, with pass/fail thresholds computed from your recorded results.'],
            ].map(([Icon, title, body]) => {
              const I = Icon as typeof Gauge;
              return (
                <article key={title as string} className="card p-6">
                  <I className="text-gold" size={26} aria-hidden />
                  <h2 className="mt-4 font-display text-xl font-bold">{title as string}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-cream/75">{body as string}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-3xl font-bold md:text-4xl">How it works</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-4">
          {[
            ['01', 'Describe the venture', 'Buyer, problem, today’s workaround and what it costs, your price, your channel.'],
            ['02', 'Answer honestly', 'Guided questions, not vibes. Attach source links and interview counts.'],
            ['03', 'Get the verdict', 'Kill, Validate first, or Build-ready — with weakest legs and kill criteria named.'],
            ['04', 'Run the sprint', '14 days to prove or kill it. Export a real PLAN.md for your repo or team.'],
          ].map(([n, t, b]) => (
            <li key={n} className="card p-6">
              <p className="font-mono text-sm font-bold text-gold">{n}</p>
              <h3 className="mt-2 font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-cream/75">{b}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            [Users, 'Founders', 'Stop guessing which idea deserves your next six months.'],
            [Coins, 'SME owners', 'Test a new service line against real willingness-to-pay before hiring for it.'],
            [Target, 'Small teams & studios', 'One shared bar for kill / validate / build across every venture you touch.'],
          ].map(([Icon, t, b]) => {
            const I = Icon as typeof Users;
            return (
              <article key={t as string} className="rounded-2xl border border-line p-6">
                <I className="text-sage" size={22} aria-hidden />
                <h3 className="mt-3 font-semibold">{t as string}</h3>
                <p className="mt-1 text-sm text-cream/75">{b as string}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-line bg-coal">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Pricing</h2>
          <p className="mt-3 max-w-2xl text-cream/75">
            Launch pricing in GH₵ and AED. Free is live today; Pro and Team open by waitlist while accounts
            and payments are finished — we would rather onboard you honestly by email than fake a checkout.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {PRICING.map((p) => (
              <article key={p.name} className={`card p-7 ${p.name === 'Pro' ? 'ring-1 ring-gold' : ''}`}>
                <h3 className="font-display text-xl font-bold">{p.name}</h3>
                <p className="mt-3 text-3xl font-extrabold">{p.gh} <span className="text-base font-semibold text-sage">/ {p.ae}</span></p>
                <p className="mt-2 text-sm text-cream/75">{p.blurb}</p>
                <ul className="mt-5 space-y-2 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden />{f}</li>
                  ))}
                </ul>
                {p.action ? (
                  <button className="btn-gold mt-7 w-full justify-center" onClick={newAudit}>{p.cta}</button>
                ) : (
                  <a
                    className="btn-ghost mt-7 w-full justify-center"
                    href={mailto(p.subject!, `Hello FWXplus,\n\nI want the Innovation Engine ${p.name} plan.\nMarket (Ghana/UAE):\nTeam size:\nWhatsApp number (optional, for onboarding):\n`)}
                  >
                    <Mail size={16} aria-hidden /> {p.cta}
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16">
        <h2 className="font-display text-3xl font-bold">Questions, answered straight</h2>
        <div className="mt-8 space-y-3">
          {FAQ.map(([q, a]) => (
            <details key={q} className="card p-5">
              <summary className="flex items-center justify-between gap-4 font-semibold">
                {q} <ChevronDown size={18} className="shrink-0 text-gold" aria-hidden />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-cream/80">{a}</p>
            </details>
          ))}
        </div>
        <div className="card mt-12 p-8 text-center">
          <h2 className="font-display text-2xl font-bold">Your idea deserves a fair trial — and a fast verdict.</h2>
          <button className="btn-gold mt-6" onClick={newAudit}>Run the free audit <ArrowRight size={18} aria-hidden /></button>
        </div>
      </section>
    </div>
  );
}

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-sage">{hint}</span>}
    </label>
  );
}

function AuditView({
  draft, setDraft, onSave, savedNote,
}: {
  draft: AuditInput;
  setDraft: (d: AuditInput) => void;
  onSave: () => void;
  savedNote: string;
}) {
  const result = useMemo(() => scoreAudit(draft), [draft]);
  const set = <K extends keyof AuditInput>(key: K, value: AuditInput[K]) => setDraft({ ...draft, [key]: value });
  const setAnswer = (key: CriterionKey, qi: number, points: AnswerPoints) => {
    const next = [...draft.answers[key]] as [AnswerPoints, AnswerPoints, AnswerPoints];
    next[qi] = points;
    setDraft({ ...draft, answers: { ...draft.answers, [key]: next } });
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <h1 className="font-display text-4xl font-bold">Idea Audit</h1>
      <p className="mt-2 max-w-2xl text-cream/75">
        Answer like an investigator, not a salesperson. The score updates live; evidence quality is graded
        separately and can veto a “Build-ready” verdict.
      </p>
      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <section className="card space-y-4 p-6" aria-label="Venture basics">
            <h2 className="font-display text-xl font-bold">The venture</h2>
            <Field label="Idea name">
              <input className="field" value={draft.ideaName} onChange={(e) => set('ideaName', e.target.value)} placeholder="e.g. MoMo reconciliation for Accra retailers" />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Market">
                <select className="field" value={draft.market} onChange={(e) => set('market', e.target.value as Market)}>
                  <option>Ghana</option><option>UAE</option><option>Both</option>
                </select>
              </Field>
              <Field label="Sector">
                <input className="field" value={draft.sector} onChange={(e) => set('sector', e.target.value)} placeholder="Retail, logistics, clinics…" />
              </Field>
            </div>
            <Field label="Economic buyer" hint="The person who can say yes and pay — not the end user.">
              <input className="field" value={draft.economicBuyer} onChange={(e) => set('economicBuyer', e.target.value)} placeholder="e.g. Owner of a shop taking 50+ MoMo payments a day" />
            </Field>
            <Field label="Problem">
              <textarea className="field" rows={3} value={draft.problem} onChange={(e) => set('problem', e.target.value)} placeholder="What breaks, for whom, how often?" />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Current workaround">
                <input className="field" value={draft.currentWorkaround} onChange={(e) => set('currentWorkaround', e.target.value)} placeholder="Excel, WhatsApp screenshots, paper…" />
              </Field>
              <Field label="Cost of the workaround">
                <input className="field" value={draft.workaroundCost} onChange={(e) => set('workaroundCost', e.target.value)} placeholder="e.g. GH₵800/month in staff time" />
              </Field>
              <Field label="Proposed price">
                <input className="field" value={draft.proposedPrice} onChange={(e) => set('proposedPrice', e.target.value)} placeholder="e.g. GH₵120/month or AED 99/month" />
              </Field>
              <Field label="Distribution channel">
                <input className="field" value={draft.distributionChannel} onChange={(e) => set('distributionChannel', e.target.value)} placeholder="Where the first 50 buyers gather" />
              </Field>
            </div>
          </section>

          {CRITERIA.map((def) => {
            const c = result.criteria.find((x) => x.key === def.key)!;
            return (
              <section key={def.key} className="card p-6" aria-label={def.label}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl font-bold">{def.label}</h2>
                    <p className="text-sm text-sage">{def.plain}</p>
                  </div>
                  <div className="text-right">
                    <ScoreBar score={c.score} />
                    <p className="mt-1 font-mono text-xs text-sage">{c.score}/5 · {c.points}/6 pts</p>
                  </div>
                </div>
                <div className="mt-5 space-y-5">
                  {def.questions.map((q, qi) => (
                    <fieldset key={q.question}>
                      <legend className="mb-2 text-sm font-semibold">{q.question}</legend>
                      <div className="grid gap-2 sm:grid-cols-3">
                        {q.options.map((opt, oi) => (
                          <button
                            key={opt}
                            type="button"
                            className="opt"
                            aria-pressed={draft.answers[def.key][qi] === oi}
                            onClick={() => setAnswer(def.key, qi, oi as AnswerPoints)}
                          >
                            {opt}
                            <span className="mt-1 block font-mono text-[11px] text-sage">{oi}/2 pts</span>
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  ))}
                </div>
              </section>
            );
          })}

          <section className="card space-y-4 p-6" aria-label="Evidence">
            <h2 className="font-display text-xl font-bold">Evidence</h2>
            <p className="text-sm text-cream/75">
              What have you actually seen? Who said it, when, and what document proves the spend?
              Do not paste customer names, phone numbers, or other personal data.
            </p>
            <Field label="Evidence notes">
              <textarea className="field" rows={4} value={draft.evidenceNotes} onChange={(e) => set('evidenceNotes', e.target.value)} placeholder="e.g. 6 shop owners interviewed 20–24 Dec; 4 showed MoMo statements; 2 pay a part-timer GH₵600/month to reconcile…" />
            </Field>
            <Field label="Source links (one URL per line)" hint="Official or reputable sources. Each link strengthens the evidence grade.">
              <textarea className="field font-mono text-sm" rows={3} value={draft.sourceLinks} onChange={(e) => set('sourceLinks', e.target.value)} placeholder={'https://…\nhttps://…'} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Buyer interviews done">
                <input
                  className="field" type="number" min={0} value={draft.interviewsDone}
                  onChange={(e) => set('interviewsDone', Math.max(0, Number(e.target.value) || 0))}
                />
              </Field>
              <Field label="Commitment evidence">
                <select className="field" value={draft.paidEvidence} onChange={(e) => set('paidEvidence', e.target.value as AuditInput['paidEvidence'])}>
                  <option value="none">None yet</option>
                  <option value="verbal">Verbal yes / waitlist</option>
                  <option value="loi">Signed LOI</option>
                  <option value="paid">Deposit or paid pilot</option>
                </select>
              </Field>
            </div>
          </section>
        </div>

        <aside className="card sticky top-24 p-6" aria-label="Live result">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-sage">Live verdict{result.answered < 18 ? ` — provisional (${result.answered}/18 answered)` : ''}</p>
          <p className="mt-3 font-display text-6xl font-bold">{result.total}<span className="text-2xl text-sage">/30</span></p>
          <div className="mt-3"><VerdictBadge verdict={result.verdict} /></div>
          <ul className="mt-4 space-y-2 text-sm text-cream/85">
            {result.verdictReasons.map((r) => <li key={r} className="flex gap-2"><ArrowRight size={15} className="mt-0.5 shrink-0 text-gold" aria-hidden />{r}</li>)}
          </ul>
          <div className="mt-5 border-t border-line pt-4">
            <p className="text-sm">
              Evidence grade <strong className="text-goldsoft">{result.evidenceGrade}</strong> (self-reported) · Confidence{' '}
              <strong className="text-goldsoft">{result.confidence}</strong>
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-cream/70">
              {result.evidenceReasons.map((r) => <li key={r}>{r}</li>)}
            </ul>
          </div>
          <div className="mt-5 border-t border-line pt-4">
            <p className="text-sm font-semibold">Weakest legs</p>
            {result.weakest.map((w) => (
              <div key={w.key} className="mt-2 flex items-center justify-between gap-3 text-sm">
                <span>{w.label}</span><ScoreBar score={w.score} />
              </div>
            ))}
            <p className="mt-4 text-sm font-semibold">Kill criteria</p>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-xs text-cream/70">
              {result.killCriteria.map((k) => <li key={k}>{k}</li>)}
            </ul>
            <p className="mt-4 text-sm font-semibold">Next actions</p>
            <ol className="mt-1 list-decimal space-y-1 pl-5 text-xs text-cream/70">
              {result.nextActions.map((a) => <li key={a}>{a}</li>)}
            </ol>
          </div>
          <button className="btn-gold mt-6 w-full justify-center" onClick={onSave}>
            <Check size={17} aria-hidden /> Save evaluation
          </button>
          {savedNote && <p className="mt-3 text-center text-sm text-sage" role="status">{savedNote}</p>}
          <p className="mt-3 text-center text-xs text-sage">Saved on this device only. Export from Saved Ideas to back up.</p>
        </aside>
      </div>
      <div className="fixed inset-x-0 bottom-14 z-20 flex items-center justify-between gap-3 border-t border-line bg-ink/95 px-5 py-3 backdrop-blur lg:hidden">
        <p className="font-display text-xl font-bold">{result.total}/30 <span className="text-sm font-semibold text-sage">{result.verdict}{result.answered < 18 ? ' · provisional' : ''}</span></p>
        <button className="btn-gold !px-5 !py-2.5 text-sm" onClick={onSave}>Save</button>
      </div>
    </div>
  );
}

function SavedView({
  evaluations, onEdit, onDelete, onImport, onSprint, go,
}: {
  evaluations: Evaluation[];
  onEdit: (ev: Evaluation) => void;
  onDelete: (id: string) => void;
  onImport: (list: Evaluation[]) => void;
  onSprint: (id: string) => void;
  go: (v: View) => void;
}) {
  const [compare, setCompare] = useState<string[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);
  const compared = evaluations.filter((e) => compare.includes(e.id));

  const importFile = async (file: File) => {
    try {
      const parsed = JSON.parse(await file.text()) as Evaluation[];
      const clean = validateEvaluations(parsed); if (clean.length) onImport(clean); else alert('No valid evaluations found in that file.');
    } catch {
      alert('That file is not a valid Innovation Engine JSON export.');
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold">Saved ideas</h1>
          <p className="mt-2 text-cream/75">Stored on this device. Tick two or more to compare. Export JSON to back up or move phones.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="btn-ghost !py-2.5" onClick={() => download('innovation-engine-export.json', JSON.stringify(evaluations, null, 2), 'application/json')} disabled={!evaluations.length}>
            <Download size={16} aria-hidden /> Export JSON
          </button>
          <button className="btn-ghost !py-2.5" onClick={() => fileRef.current?.click()}>
            <Upload size={16} aria-hidden /> Import JSON
          </button>
          <input ref={fileRef} type="file" accept="application/json" className="hidden" aria-label="Import JSON file"
            onChange={(e) => e.target.files?.[0] && importFile(e.target.files[0])} />
          <button className="btn-gold !py-2.5" onClick={() => go('audit')}><Plus size={16} aria-hidden /> New audit</button>
        </div>
      </div>

      {!evaluations.length && (
        <div className="card mt-10 p-10 text-center">
          <BookOpen className="mx-auto text-gold" size={32} aria-hidden />
          <p className="mt-4 font-display text-2xl font-bold">No saved ideas yet</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-cream/75">Run your first audit, or load the labelled sample from the home page to see how scoring and the sprint work.</p>
          <button className="btn-gold mt-6" onClick={() => go('audit')}>Audit an idea</button>
        </div>
      )}

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {evaluations.map((ev) => {
          const r = scoreAudit(ev.input);
          return (
            <article key={ev.id} className="card p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-bold">{ev.input.ideaName || 'Untitled idea'}</h2>
                  <p className="mt-1 text-xs text-sage">
                    {ev.input.market} · {ev.input.sector || 'No sector'} · Updated {new Date(ev.updatedAt).toLocaleDateString()}
                    {ev.sample ? ' · SAMPLE DATA' : ''}
                  </p>
                </div>
                <p className="font-display text-3xl font-bold">{r.total}<span className="text-sm text-sage">/30</span></p>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <VerdictBadge verdict={r.verdict} />
                <span className="chip">Evidence {r.evidenceGrade}</span>
                <span className="chip">Confidence {r.confidence}</span>
                <label className="chip flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox" checked={compare.includes(ev.id)}
                    onChange={(e) => setCompare(e.target.checked ? [...compare, ev.id] : compare.filter((x) => x !== ev.id))}
                  /> Compare
                </label>
              </div>
              <div className="mt-4 space-y-1.5">
                {r.criteria.map((c) => (
                  <div key={c.key} className="flex items-center justify-between gap-3 text-xs">
                    <span className="text-cream/80">{c.label}</span><ScoreBar score={c.score} />
                  </div>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <button className="btn-ghost !px-4 !py-2 text-sm" onClick={() => onEdit(ev)}><Pencil size={14} aria-hidden /> Edit</button>
                <button className="btn-ghost !px-4 !py-2 text-sm" onClick={() => onSprint(ev.id)}><CalendarDays size={14} aria-hidden /> Sprint</button>
                <button className="btn-ghost !px-4 !py-2 text-sm" onClick={() => download('PLAN.md', planMarkdown(ev), 'text/markdown')}>
                  <Download size={14} aria-hidden /> PLAN.md
                </button>
                <button className="btn-ghost !px-4 !py-2 text-sm" onClick={() => { onEdit(ev); setTimeout(() => window.print(), 150); }}>
                  <Printer size={14} aria-hidden /> Print report
                </button>
                <button
                  className="btn-ghost !px-4 !py-2 text-sm !border-clay/60 text-clay"
                  onClick={() => { if (confirm(`Delete “${ev.input.ideaName || 'Untitled idea'}”? This cannot be undone.`)) onDelete(ev.id); }}
                >
                  <Trash2 size={14} aria-hidden /> Delete
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {compared.length >= 2 && (
        <section className="card mt-8 overflow-x-auto p-6" aria-label="Comparison">
          <h2 className="font-display text-2xl font-bold">Compare</h2>
          <table className="mt-4 w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                <th className="py-2 pr-4">Criterion</th>
                {compared.map((ev) => <th key={ev.id} className="py-2 pr-4">{ev.input.ideaName || 'Untitled'}</th>)}
              </tr>
            </thead>
            <tbody>
              {CRITERIA.map((def) => (
                <tr key={def.key} className="border-b border-line/50">
                  <td className="py-2 pr-4 text-cream/80">{def.label}</td>
                  {compared.map((ev) => (
                    <td key={ev.id} className="py-2 pr-4 font-mono">
                      {scoreAudit(ev.input).criteria.find((c) => c.key === def.key)!.score}/5
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="font-bold">
                <td className="py-2 pr-4">Total / verdict / evidence</td>
                {compared.map((ev) => {
                  const r = scoreAudit(ev.input);
                  return <td key={ev.id} className="py-2 pr-4">{r.total}/30 · {r.verdict} · {r.evidenceGrade}</td>;
                })}
              </tr>
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}

function SprintView({
  evaluations, selectedId, setSelectedId, update, go,
}: {
  evaluations: Evaluation[];
  selectedId: string;
  setSelectedId: (id: string) => void;
  update: (ev: Evaluation) => void;
  go: (v: View) => void;
}) {
  const ev = evaluations.find((e) => e.id === selectedId) ?? evaluations[0];
  if (!ev) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-16 text-center">
        <CalendarDays className="mx-auto text-gold" size={36} aria-hidden />
        <h1 className="mt-4 font-display text-3xl font-bold">No sprint yet</h1>
        <p className="mt-2 text-cream/75">Save an idea audit first — the 14-day sprint is generated from its weakest legs, buyer and price.</p>
        <button className="btn-gold mt-6" onClick={() => go('audit')}>Run an audit</button>
      </div>
    );
  }
  const sv = sprintVerdict(ev.tracker);
  const doneCount = ev.sprintTasks.filter((t) => t.done).length;
  const trackerFields: [keyof Evaluation['tracker'], string][] = [
    ['interviewsDone', 'Interviews done'],
    ['problemConfirmed', 'Problem confirmed'],
    ['priceAccepted', 'Price accepted'],
    ['commitments', 'Commitments (LOI / deposit / paid)'],
    ['channelReplies', 'Qualified channel replies'],
  ];

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <h1 className="font-display text-4xl font-bold">14-day validation sprint</h1>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <label className="text-sm font-semibold" htmlFor="sprint-idea">Idea</label>
        <select id="sprint-idea" className="field !w-auto" value={ev.id} onChange={(e) => setSelectedId(e.target.value)}>
          {evaluations.map((e) => <option key={e.id} value={e.id}>{e.input.ideaName || 'Untitled idea'}</option>)}
        </select>
        <span className="chip">{doneCount}/14 days done</span>
        <span className={`chip font-bold ${sv.status === 'Pass' ? '!border-gold text-goldsoft' : sv.status === 'Fail' ? '!border-clay text-clay' : ''}`}>
          Sprint: {sv.status}
        </span>
      </div>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
        <ol className="space-y-3">
          {ev.sprintTasks.map((task) => (
            <li key={task.id} className={`card flex gap-4 p-5 ${task.done ? 'opacity-60' : ''}`}>
              <input
                type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#c9a227]" checked={task.done}
                aria-label={`Mark day ${task.day} done`}
                onChange={(e) => update({ ...ev, sprintTasks: ev.sprintTasks.map((t) => (t.id === task.id ? { ...t, done: e.target.checked } : t)) })}
              />
              <div className="w-full">
                <p className="font-mono text-xs font-bold text-gold">DAY {task.day}</p>
                <input
                  className="w-full bg-transparent font-semibold outline-none focus:underline"
                  value={task.title} aria-label={`Day ${task.day} title`}
                  onChange={(e) => update({ ...ev, sprintTasks: ev.sprintTasks.map((t) => (t.id === task.id ? { ...t, title: e.target.value } : t)) })}
                />
                <p className="mt-1 text-sm text-cream/75">{task.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        <aside className="card sticky top-24 p-6">
          <h2 className="font-display text-xl font-bold">Results tracker</h2>
          <p className="mt-2 rounded-xl border border-clay/50 bg-clay/10 p-3 text-xs leading-relaxed">
            Counts only. Do not enter customer names, phone numbers, or other personal data into this app.
            Keep interview notes in your own files.
          </p>
          <div className="mt-4 space-y-3">
            {trackerFields.map(([key, label]) => (
              <label key={key} className="flex items-center justify-between gap-3 text-sm">
                <span>{label}</span>
                <input
                  type="number" min={0} className="field !w-24 text-center" value={ev.tracker[key]}
                  onChange={(e) => update({ ...ev, tracker: { ...ev.tracker, [key]: Math.max(0, Math.floor(Number(e.target.value) || 0)) } })}
                />
              </label>
            ))}
          </div>
          <div className="mt-5 border-t border-line pt-4">
            <p className="font-semibold">Thresholds — {sv.status}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-cream/75">
              {sv.lines.map((l) => <li key={l}>{l}</li>)}
            </ul>
          </div>
          <button className="btn-gold mt-6 w-full justify-center" onClick={() => download('PLAN.md', planMarkdown(ev), 'text/markdown')}>
            <Download size={16} aria-hidden /> Export PLAN.md with sprint
          </button>
        </aside>
      </div>
    </div>
  );
}

function OpportunitiesView({ startFrom }: { startFrom: (title: string, market: Market, buyer: string, problem: string) => void }) {
  const [filter, setFilter] = useState<'All' | 'Ghana' | 'UAE'>('All');
  const list = OPPORTUNITIES.filter((o) => filter === 'All' || o.market === filter);
  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <h1 className="font-display text-4xl font-bold">Opportunity Library</h1>
      <p className="mt-3 max-w-3xl text-cream/75">
        Ghana and UAE briefs checked 27 Dec 2026. <strong className="text-goldsoft">Verified facts</strong> carry a source and date.
        Everything else is labelled an <strong>FWXplus hypothesis — validate it</strong>. No market-size or willingness-to-pay
        numbers are claimed, because none were verified.
      </p>
      <div className="mt-6 flex gap-2" role="group" aria-label="Filter by market">
        {(['All', 'Ghana', 'UAE'] as const).map((f) => (
          <button key={f} className="opt !w-auto !rounded-full px-5" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {list.map((o) => (
          <article key={o.id} className="card flex flex-col p-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-sage">{o.market} · FWXplus hypothesis — validate</p>
            <h2 className="mt-2 font-display text-2xl font-bold">{o.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-cream/85">{o.problem}</p>
            <p className="mt-3 text-sm"><strong className="text-goldsoft">Why now</strong> <span className="text-sage">(sourced below)</span><strong className="text-goldsoft">:</strong> {o.whyNow}</p>
            <p className="mt-2 text-sm"><strong className="text-goldsoft">Hypothesis:</strong> {o.hypothesis}</p>
            <p className="mt-2 text-sm"><strong className="text-goldsoft">Buyer:</strong> {o.economicBuyer}</p>
            <p className="mt-2 text-sm"><strong className="text-goldsoft">First validation step:</strong> {o.validationFirstStep}</p>
            <details className="mt-4 rounded-xl border border-line p-4">
              <summary className="flex items-center justify-between text-sm font-semibold">
                Verified facts + sources <ChevronDown size={16} className="text-gold" aria-hidden />
              </summary>
              <ul className="mt-3 space-y-3 text-xs leading-relaxed text-cream/80">
                {o.verifiedFacts.map((f) => (
                  <li key={f.claim}>
                    {f.claim}{' '}
                    <a className="text-goldsoft underline" href={f.url} target="_blank" rel="noreferrer">
                      {f.sourceName} · {f.sourceDate}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
            <button
              className="btn-gold mt-5 justify-center"
              onClick={() => startFrom(o.title, o.market, o.economicBuyer.replace(/^Hypothesis:\s*/i, ''), o.problem)}
            >
              Audit this opportunity <ArrowRight size={16} aria-hidden />
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}

function PrintReport({ draft }: { draft: AuditInput }) {
  const r = scoreAudit(draft);
  return (
    <section className="print-report mx-auto max-w-3xl px-5 py-10" aria-hidden>
      <h1 style={{ fontSize: 28, fontWeight: 700 }}>{draft.ideaName || 'Untitled idea'} — Innovation Engine report</h1>
      <p>FWXplus (Frameworks x+) · {draft.market} · {draft.sector} · Printed {new Date().toLocaleDateString()}</p>
      <h2 style={{ fontSize: 20, fontWeight: 700, marginTop: 20 }}>{r.total}/30 — {r.verdict} · Evidence {r.evidenceGrade} · Confidence {r.confidence}</h2>
      {r.verdictReasons.map((x) => <p key={x}>• {x}</p>)}
      <h3 style={{ fontWeight: 700, marginTop: 16 }}>Criteria</h3>
      {r.criteria.map((c) => <p key={c.key}>{c.label}: {c.score}/5 ({c.points}/6 guided points)</p>)}
      <h3 style={{ fontWeight: 700, marginTop: 16 }}>Buyer &amp; problem</h3>
      <p>{draft.economicBuyer}</p><p>{draft.problem}</p>
      <p>Workaround: {draft.currentWorkaround} · Cost: {draft.workaroundCost} · Price: {draft.proposedPrice}</p>
      <h3 style={{ fontWeight: 700, marginTop: 16 }}>Kill criteria</h3>
      {r.killCriteria.map((x) => <p key={x}>• {x}</p>)}
      <h3 style={{ fontWeight: 700, marginTop: 16 }}>Next actions</h3>
      {r.nextActions.map((x) => <p key={x}>• {x}</p>)}
      <p style={{ marginTop: 24 }}>Analyze. Structure. Execute. — info@fwxplus.com — fwxplus.com</p>
    </section>
  );
}

export default function App() {
  const [view, setView] = useState<View>('home');
  const [evaluations, setEvaluations] = useState<Evaluation[]>(() => loadEvaluations());
  const [draft, setDraft] = useState<AuditInput>(() => blankInput());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [sprintId, setSprintId] = useState('');
  const [savedNote, setSavedNote] = useState('');

  const [storageOk, setStorageOk] = useState(true);
  useEffect(() => { setStorageOk(saveEvaluations(evaluations)); }, [evaluations]);
  // Braces matter: newer browsers return a promise from scrollTo, and React would
  // treat a returned value as a cleanup function and crash on the next view change.
  useEffect(() => { window.scrollTo({ top: 0 }); }, [view]);

  const go = (v: View) => { setView(v); setSavedNote(''); };
  const newAudit = () => { setDraft(blankInput()); setEditingId(null); setSavedNote(''); setView('audit'); };

  const saveDraft = () => {
    if (editingId) {
      setEvaluations((list) =>
        list.map((e) => (e.id === editingId ? { ...e, input: draft, updatedAt: new Date().toISOString() } : e)),
      );
      setSavedNote(storageOk ? 'Updated. Find it under Saved Ideas.' : 'Warning: browser storage is full/blocked — export JSON now or this will not survive a refresh.');
    } else {
      const ev = newEvaluation(draft);
      setEvaluations((list) => [ev, ...list]);
      setEditingId(ev.id);
      setSprintId(ev.id);
      setSavedNote(storageOk ? 'Saved on this device. Your 14-day sprint is ready under Sprint.' : 'Warning: browser storage is full/blocked — export JSON now or this will not survive a refresh.');
    }
  };

  const loadSample = () => {
    const existing = evaluations.find((e) => e.sample);
    if (existing) { edit(existing); setSavedNote('Sample loaded — labelled SAMPLE, replace with your evidence.'); return; }
    const input = sampleInput();
    const ev = newEvaluation(input, true);
    setEvaluations((list) => [ev, ...list]);
    setDraft(input);
    setEditingId(ev.id);
    setSprintId(ev.id);
    setView('audit');
    setSavedNote('Sample loaded — labelled SAMPLE, replace with your evidence.');
  };

  const edit = (ev: Evaluation) => { setDraft(ev.input); setEditingId(ev.id); setSprintId(ev.id); setView('audit'); };

  const nav: [View, string][] = [
    ['home', 'Home'], ['audit', 'Idea Audit'], ['saved', 'Saved Ideas'], ['sprint', 'Sprint'], ['opps', 'Opportunities'],
  ];

  return (
    <div className="min-h-screen">
      <header className="no-print sticky top-0 z-20 border-b border-line bg-ink/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <button onClick={() => go('home')} aria-label="Innovation Engine home"><Logo /></button>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {nav.map(([v, label]) => (
              <button
                key={v} onClick={() => go(v)}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${view === v ? 'bg-gold text-ink' : 'text-cream/80 hover:text-cream'}`}
                aria-current={view === v ? 'page' : undefined}
              >
                {label}
              </button>
            ))}
          </nav>
          <button className="btn-gold hidden !px-5 !py-2.5 text-sm lg:inline-flex" onClick={newAudit}>
            <Plus size={16} aria-hidden /> New audit
          </button>
        </div>
      </header>

      <main className="no-print pb-24 md:pb-0">
        {view === 'home' && <Landing loadSample={loadSample} newAudit={newAudit} />}
        {view === 'audit' && <AuditView draft={draft} setDraft={setDraft} onSave={saveDraft} savedNote={savedNote} />}
        {view === 'saved' && (
          <SavedView
            evaluations={evaluations}
            onEdit={edit}
            onDelete={(id) => { setEvaluations((list) => list.filter((e) => e.id !== id)); if (editingId === id) { setEditingId(null); setDraft(blankInput()); } }}
            onImport={(list) => setEvaluations((prev) => [...list.filter((n) => !prev.some((p) => p.id === n.id)), ...prev])}
            onSprint={(id) => { setSprintId(id); go('sprint'); }}
            go={(v) => (v === 'audit' ? newAudit() : go(v))}
          />
        )}
        {view === 'sprint' && (
          <SprintView
            evaluations={evaluations}
            selectedId={sprintId}
            setSelectedId={setSprintId}
            update={(ev) => setEvaluations((list) => list.map((e) => (e.id === ev.id ? { ...ev, updatedAt: new Date().toISOString() } : e)))}
            go={(v) => (v === 'audit' ? newAudit() : go(v))}
          />
        )}
        {view === 'opps' && (
          <OpportunitiesView
            startFrom={(title, market, buyer, problem) => {
              setDraft({ ...blankInput(), ideaName: title, market, economicBuyer: buyer, problem });
              setEditingId(null);
              go('audit');
            }}
          />
        )}
      </main>

      <PrintReport draft={draft} />

      <footer className="no-print border-t border-line bg-coal pb-20 md:pb-0">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
          <div>
            <Logo />
            <p className="mt-4 text-sm text-cream/70">Analyze. Structure. Execute.<br />Evidence-first venture validation for Ghana + UAE.</p>
          </div>
          <div className="text-sm">
            <p className="font-bold">Product</p>
            <ul className="mt-3 space-y-2 text-cream/75">
              {nav.map(([v, label]) => (
                <li key={v}><button className="hover:text-goldsoft" onClick={() => go(v)}>{label}</button></li>
              ))}
            </ul>
          </div>
          <div className="text-sm">
            <p className="font-bold">FWXplus</p>
            <ul className="mt-3 space-y-2 text-cream/75">
              <li><a className="hover:text-goldsoft" href="https://fwxplus.com" target="_blank" rel="noreferrer">fwxplus.com</a></li>
              <li><a className="hover:text-goldsoft" href={`mailto:${CONTACT}`}>{CONTACT}</a></li>
              <li><a className="hover:text-goldsoft" href="https://github.com/Ikesons54/Innovation-Engine" target="_blank" rel="noreferrer">GitHub repo</a></li>
            </ul>
            <img src="/fwxplus-powered-by-light.svg" alt="Powered by FWXplus" width={142} height={24} className="mt-5" />
            <p className="mt-4 text-xs text-sage">© 2026 Frameworks x+ (FWXplus). All rights reserved. Build {BUILD} · v1 is local-first: your audits stay on your device.</p>
          </div>
        </div>
      </footer>

      <nav className="no-print fixed inset-x-0 bottom-0 z-20 border-t border-line bg-ink/95 backdrop-blur md:hidden" aria-label="Mobile">
        <div className="grid grid-cols-5">
          {nav.map(([v, label]) => (
            <button
              key={v} onClick={() => go(v)} aria-current={view === v ? 'page' : undefined}
              className={`px-1 py-3 text-[11px] font-bold ${view === v ? 'text-goldsoft' : 'text-cream/70'}`}
            >
              {label.replace('Idea ', '').replace('Saved Ideas', 'Saved')}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
