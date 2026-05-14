/**
 * Hard-coded achievement templates for the Mundane Milestone Generator.
 *
 * ────────────────────────────────────────────────────────────────────────────
 * HOW TO ADD MORE ACHIEVEMENTS
 * ────────────────────────────────────────────────────────────────────────────
 * 1. Copy one of the objects below as a template.
 * 2. Give it a unique `id` (any short kebab-case string).
 * 3. Pick a `category` from: 'Office' | 'City Life' | 'Domestic' | 'Transport' | 'Social Media'
 * 4. Write the `text` — the main achievement body. Do NOT include the person's
 *    name; that is added separately on the plaque.
 * 5. (Optional) Add a `suffix` for a punchy dramatic flourish at the end,
 *    e.g. "Pure Optimism." or "No hesitation."
 * ────────────────────────────────────────────────────────────────────────────
 */

import type { AchievementTemplate } from '../types';

export const ACHIEVEMENT_TEMPLATES: AchievementTemplate[] = [
  // ── Office ────────────────────────────────────────────────────────────────
  {
    id: 'zoom-call',
    category: 'Office',
    text: "Managed to leave a Zoom call without saying 'Can you hear me?' — twelve times in a row.",
    suffix: 'A new era of silence.',
  },
  {
    id: 'scan-to-email',
    category: 'Office',
    text: "Found the 'Scan to Email' button on the office printer. First attempt. No instructions consulted.",
    suffix: 'Unassisted.',
  },
  {
    id: 'reply-all',
    category: 'Office',
    text: "Resisted the Reply All button for an entire calendar year despite extreme provocation.",
    suffix: 'The discipline of saints.',
  },
  {
    id: 'meeting-email',
    category: 'Office',
    text: "Left a meeting that could have been an email. Was not fired.",
    suffix: 'Survived.',
  },
  {
    id: 'two-minutes',
    category: 'Office',
    text: "Said 'I'll be two minutes' on a phone call. Was, in fact, two minutes.",
    suffix: 'Witnessed by colleagues. Recorded here for posterity.',
  },
  {
    id: 'correct-toilet-floor',
    category: 'Office',
    text: "Got off the lift on the correct floor without double-checking the button. Every day. For a week.",
  },

  // ── City Life ─────────────────────────────────────────────────────────────
  {
    id: 'escalator-stand-right',
    category: 'City Life',
    text: "Stood on the right of the escalator without being asked. Voluntarily. Rush hour.",
    suffix: 'A selfless act.',
  },
  {
    id: 'door-hold',
    category: 'City Life',
    text: "Held a door open for someone slightly too far away, creating an awkward trot situation. Stood firm. Did not let go early.",
    suffix: 'Integrity, uncompromised.',
  },
  {
    id: 'parallel-park',
    category: 'City Life',
    text: "Successfully parallel parked. No reversing. No second attempt. Full audience watching.",
    suffix: 'No further comment necessary.',
  },
  {
    id: 'coffee-order',
    category: 'City Life',
    text: "Received the correct coffee order without having to spell their own name, twice, using the NATO phonetic alphabet.",
    suffix: 'A statistical improbability.',
  },
  {
    id: 'elevator-prediction',
    category: 'City Life',
    text: "Correctly predicted which elevator would arrive first — three times in one week. In the same building.",
    suffix: 'The gift. Acknowledged, at last.',
  },

  // ── Domestic ──────────────────────────────────────────────────────────────
  {
    id: 'fiver-in-wash',
    category: 'Domestic',
    text: "Once found a £5 note in these trousers after they had been through a 40°C wash.",
    suffix: 'Pure Optimism.',
  },
  {
    id: 'ikea-no-spare-parts',
    category: 'Domestic',
    text: "Assembled an IKEA KALLAX unit with zero spare parts remaining and the instructions consulted only twice.",
    suffix: 'Officially enough.',
  },
  {
    id: 'tupperware-lid',
    category: 'Domestic',
    text: "Matched a Tupperware container to its correct lid on the first attempt. The lid had been missing since February.",
  },
  {
    id: 'dishwasher-correct',
    category: 'Domestic',
    text: "Loaded the dishwasher in a manner that another adult human being described, without prompting, as 'fine, actually'.",
    suffix: 'Vindication.',
  },

  // ── Transport ─────────────────────────────────────────────────────────────
  {
    id: 'train-seat',
    category: 'Transport',
    text: "Boarded a rush-hour train, secured a window seat with a working table, and faced the direction of travel.",
    suffix: 'The trifecta. Never repeated.',
  },
  {
    id: 'green-lights',
    category: 'Transport',
    text: "Hit every green light on the A406 between Hanger Lane and Brent Cross. On a Friday. In both directions.",
    suffix: 'Unconfirmed. Believed.',
  },
  {
    id: 'self-checkout',
    category: 'Transport',
    text: "Used a supermarket self-checkout without triggering the 'Unexpected item in bagging area' alert. Six items. No assistance.",
    suffix: 'Flawless.',
  },

  // ── Social Media ──────────────────────────────────────────────────────────
  {
    id: 'no-screenshot',
    category: 'Social Media',
    text: "Witnessed a mildly infuriating tweet and did not screenshot it, share it, or mention it at dinner.",
    suffix: 'Restraint, embodied.',
  },
  {
    id: 'read-receipt',
    category: 'Social Media',
    text: "Left a WhatsApp message on read for exactly the right amount of time — long enough to seem busy, short enough to seem interested.",
    suffix: 'The art form of our age.',
  },
  {
    id: 'group-chat',
    category: 'Social Media',
    text: "Successfully muted a group chat, experienced two weeks of peace, and remembered to unmute it before the event it was about.",
    suffix: 'Logistical excellence.',
  },
];

/** All unique categories derived from the template list. */
export const ACHIEVEMENT_CATEGORIES: AchievementTemplate['category'][] = [
  ...new Set(ACHIEVEMENT_TEMPLATES.map((t) => t.category)),
];

/** Look up a template by its id. */
export function getTemplateById(id: string): AchievementTemplate | undefined {
  return ACHIEVEMENT_TEMPLATES.find((t) => t.id === id);
}
