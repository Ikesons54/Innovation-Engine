export type Market = 'Ghana' | 'UAE' | 'Both';

export type CriterionKey =
  | 'painFrequency'
  | 'wtpEvidence'
  | 'infrastructureFeasibility'
  | 'competitiveGap'
  | 'complianceSimplicity'
  | 'distributionAccess';

/** Each guided question is answered 0, 1 or 2 points. Three questions per criterion. */
export type AnswerPoints = 0 | 1 | 2;

export interface AuditInput {
  ideaName: string;
  market: Market;
  sector: string;
  economicBuyer: string;
  problem: string;
  currentWorkaround: string;
  workaroundCost: string;
  proposedPrice: string;
  evidenceNotes: string;
  sourceLinks: string; // one URL per line
  distributionChannel: string;
  interviewsDone: number;
  paidEvidence: 'none' | 'verbal' | 'loi' | 'paid';
  answers: Record<CriterionKey, [AnswerPoints | null, AnswerPoints | null, AnswerPoints | null]>;
}

export interface CriterionResult {
  key: CriterionKey;
  label: string;
  points: number; // 0..6
  score: number; // 1..5
  reasons: string[];
}

export type Verdict = 'Kill' | 'Validate first' | 'Build-ready';

export interface AuditResult {
  criteria: CriterionResult[];
  total: number; // /30
  verdict: Verdict;
  verdictReasons: string[];
  weakest: CriterionResult[];
  killCriteria: string[];
  nextActions: string[];
  evidenceGrade: 'A' | 'B' | 'C' | 'D';
  evidenceReasons: string[];
  confidence: 'Low' | 'Medium' | 'High';
  answered: number; // guided questions answered, of 18
}

export interface SprintTask {
  id: string;
  day: number;
  title: string;
  detail: string;
  done: boolean;
}

export interface SprintTracker {
  interviewsDone: number;
  problemConfirmed: number;
  priceAccepted: number;
  commitments: number;
  channelReplies: number;
}

export interface Evaluation {
  id: string;
  createdAt: string;
  updatedAt: string;
  sample?: boolean;
  input: AuditInput;
  sprintTasks: SprintTask[];
  tracker: SprintTracker;
}

export interface Opportunity {
  id: string;
  title: string;
  market: 'Ghana' | 'UAE';
  problem: string;
  whyNow: string;
  economicBuyer: string;
  validationFirstStep: string;
  hypothesis: string;
  verifiedFacts: { claim: string; sourceName: string; sourceDate: string; url: string }[];
}
