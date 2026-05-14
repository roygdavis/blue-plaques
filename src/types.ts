export type AchievementCategory =
  | 'Office'
  | 'City Life'
  | 'Domestic'
  | 'Transport'
  | 'Social Media';

export interface AchievementTemplate {
  id: string;
  category: AchievementCategory;
  /** The achievement body text. Does not include the person's name. */
  text: string;
  /** Optional dramatic flourish appended after the main text. */
  suffix?: string;
}

export interface PlaqueData {
  id: string;
  /** Person being commemorated, e.g. "Kevin Smith" */
  name: string;
  /** Start year, e.g. "2024" */
  yearFrom: string;
  /** End year, e.g. "2026" */
  yearTo: string;
  /** The selected achievement template id */
  templateId: string;
  /** Unix timestamp of when the plaque was created */
  createdAt: number;
}
