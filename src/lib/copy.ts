import { format } from 'date-fns';

const EDITORIAL_LINES = [
  'The light was soft. The day was slow.',
  'A little pocket of time worth keeping.',
  'Nothing big happened. Everything felt good.',
  'We were there, and that was enough.',
];

const HAND_LINES = ['the good stuff', 'a day to keep', 'little moments', 'just us'];

const FILM_LINES = ['one roll, one day', 'developed with love', 'no retakes', 'the grain remembers'];

const MINIMAL_LINES = ['A day, kept.', 'Time, held still.', 'This was the day.', 'Nothing more needed.'];

const pick = (lines: string[], date: Date) => lines[date.getDate() % lines.length];

export const storyCaption = (date: Date, caption: string) =>
  caption.trim().length > 0 ? caption.trim() : pick(EDITORIAL_LINES, date);

export const handCaption = (date: Date, caption: string) =>
  caption.trim().length > 0 ? caption.trim() : pick(HAND_LINES, date);

export const filmCaption = (date: Date, caption: string) =>
  caption.trim().length > 0 ? caption.trim() : pick(FILM_LINES, date);

export const minimalCaption = (date: Date, caption: string) =>
  caption.trim().length > 0 ? caption.trim() : pick(MINIMAL_LINES, date);

export const signature = (handle: string) => (handle.trim() ? `@${handle.replace(/^@+/, '')}` : '');

export const shortMonth = (date: Date) => format(date, 'MMM').toUpperCase();
export const weekday = (date: Date) => format(date, 'EEEE').toUpperCase();
export const fullYear = (date: Date) => format(date, 'yyyy');
export const numericDate = (date: Date) => format(date, 'MM.dd.yy');
export const slashDate = (date: Date) => format(date, 'MM / dd / yyyy');
