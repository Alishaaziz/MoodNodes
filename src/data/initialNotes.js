/**
 * Starter data, category tabs, pastel color themes, and helper functions
 * for MoodNotes. Keeping configuration in one file makes it easy to customize.
 */

// Filter bar tabs (includes "All" plus the five note categories)
export const FILTER_CATEGORIES = ['All', 'Study', 'Goals', 'Fun', 'Ideas', 'Reading'];

// Categories available when creating a new note
export const NOTE_CATEGORIES = ['Study', 'Goals', 'Fun', 'Ideas', 'Reading'];

// Pastel sticky-note color palette matching the UI design
export const PASTEL_COLORS = [
  {
    id: 'butter',
    label: 'Butter Yellow',
    hex: '#FEF9C3',
    cardBg: 'rgba(254, 249, 195, 0.94)',
    badgeBg: 'rgba(217, 179, 54, 0.28)',
    badgeText: '#785A0D',
    border: 'rgba(255, 255, 255, 0.65)',
  },
  {
    id: 'blush',
    label: 'Blush Pink',
    hex: '#FCE7F3',
    cardBg: 'rgba(252, 231, 243, 0.94)',
    badgeBg: 'rgba(219, 108, 159, 0.25)',
    badgeText: '#831843',
    border: 'rgba(255, 255, 255, 0.65)',
  },
  {
    id: 'mint',
    label: 'Mint Green',
    hex: '#DCFCE7',
    cardBg: 'rgba(220, 252, 231, 0.94)',
    badgeBg: 'rgba(63, 166, 107, 0.24)',
    badgeText: '#14532D',
    border: 'rgba(255, 255, 255, 0.65)',
  },
  {
    id: 'lavender',
    label: 'Lavender',
    hex: '#F3E8FF',
    cardBg: 'rgba(243, 232, 255, 0.94)',
    badgeBg: 'rgba(155, 105, 224, 0.25)',
    badgeText: '#581C87',
    border: 'rgba(255, 255, 255, 0.65)',
  },
  {
    id: 'sky',
    label: 'Sky Blue',
    hex: '#E0F2FE',
    cardBg: 'rgba(224, 242, 254, 0.94)',
    badgeBg: 'rgba(56, 148, 214, 0.25)',
    badgeText: '#0C4A6E',
    border: 'rgba(255, 255, 255, 0.65)',
  },
  {
    id: 'peach',
    label: 'Peach',
    hex: '#FFEDD5',
    cardBg: 'rgba(255, 237, 213, 0.94)',
    badgeBg: 'rgba(234, 138, 69, 0.26)',
    badgeText: '#7C2D12',
    border: 'rgba(255, 255, 255, 0.65)',
  },
];

// Default color assigned when a user switches category in the New Note modal
export const DEFAULT_COLOR_BY_CATEGORY = {
  Study: 'butter',
  Goals: 'blush',
  Ideas: 'mint',
  Fun: 'lavender',
  Reading: 'peach',
};

// Look up a full color theme object by id or hex fallback
export function getColorTheme(colorId) {
  return (
    PASTEL_COLORS.find((color) => color.id === colorId || color.hex === colorId) ||
    PASTEL_COLORS[0]
  );
}

// Format a timestamp or date string as "Dec 20, 2026"
export function formatNoteDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

// Pre-loaded starter notes shown on a user's first visit (when localStorage is empty)
export const INITIAL_NOTES = [
  {
    id: 'starter-calculus',
    title: 'Advanced Calculus Review',
    category: 'Study',
    color: 'butter',
    pinned: false,
    createdAt: '2026-12-18T14:00:00Z',
    content: [
      '• Practice integration by parts',
      '• Revise Taylor series proofs',
      '• Problem Set 4 due Tuesday',
      '• Group study session @ 4pm',
    ].join('\n'),
  },
  {
    id: 'starter-wellness',
    title: 'Q1 Health & Wellness',
    category: 'Goals',
    color: 'blush',
    pinned: false,
    createdAt: '2026-12-19T10:30:00Z',
    content: [
      '[x] Morning 20-min stretch',
      '[x] Drink 3L water daily',
      '[ ] Run 5k on Wednesday',
      '[ ] Meal prep Sunday',
    ].join('\n'),
  },
  {
    id: 'starter-podcast',
    title: 'Podcast Brainstorm',
    category: 'Ideas',
    color: 'mint',
    pinned: false,
    createdAt: '2026-12-17T16:15:00Z',
    content: [
      'Focus on indie creators & daily creative habits.',
      '',
      '• Guest wishlist: Sarah K., David L.',
      '• 15-minute weekly episodes',
      '• Draft launch strategy',
    ].join('\n'),
  },
  {
    id: 'starter-quote',
    title: 'Quote of the Week',
    category: 'Fun',
    color: 'lavender',
    pinned: false,
    createdAt: '2026-12-20T09:15:00Z',
    content:
      '"The details are not the details. They make the design." — Charles Eames. Remember to take a mindful breath today!',
  },
  {
    id: 'starter-reminders',
    title: 'Daily Reminders',
    category: 'Study',
    color: 'sky',
    pinned: false,
    createdAt: '2026-12-20T08:45:00Z',
    content: [
      '• Pick up mail at reception',
      '• Call Mom at 6 PM',
      '• Update design system tokens',
      '• Review product team feedback',
      '• Submit weekly timesheet',
    ].join('\n'),
  },
  {
    id: 'starter-reading',
    title: 'Winter Reading List',
    category: 'Reading',
    color: 'peach',
    pinned: false,
    createdAt: '2026-12-16T18:00:00Z',
    content: [
      '• Design for Emotion — Aarron Walter',
      '• Show Your Work! — Austin Kleon',
      '• Thinking, Fast and Slow — Daniel Kahneman',
      '• Creative Selection — Ken Kocienda',
    ].join('\n'),
  },
];
