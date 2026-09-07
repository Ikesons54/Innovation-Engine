import { CustomIdeaData, generateCustomBlueprint, parsePromptToCustomIdea } from '../utils/engineGenerator';

export interface BlueprintSection {
  id: string;
  number: number;
  title: string;
  badge?: string;
  contentMarkdown: string;
  hasCode?: boolean;
}

const defaultFreightAuditIdea: CustomIdeaData = parsePromptToCustomIdea(
  'Automated Freight Invoice & Carrier Overcharge Recovery Engine',
  'Cross-Border Logistics & Freight Operations'
);

export const fullProductionBlueprint: BlueprintSection[] = generateCustomBlueprint(defaultFreightAuditIdea);
