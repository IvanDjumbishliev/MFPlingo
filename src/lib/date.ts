import {
  addDays,
  addMonths,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  startOfMonth,
  startOfWeek,
  subYears,
} from 'date-fns';

/** Stable local key for a day: YYYY-MM-DD (not UTC). */
export const dayKey = (date: Date) => format(date, 'yyyy-MM-dd');

export const fromDayKey = (key: string) => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const startOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const endOfDay = (date: Date) => addDays(startOfDay(date), 1);

export const monthGrid = (month: Date) => {
  const start = startOfWeek(startOfMonth(month), { weekStartsOn: 1 });
  const end = endOfWeek(endOfMonth(month), { weekStartsOn: 1 });
  const days: Date[] = [];
  let cursor = start;
  while (cursor <= end) {
    days.push(cursor);
    cursor = addDays(cursor, 1);
  }
  return days;
};

export const moveMonth = (month: Date, delta: number) => addMonths(month, delta);

export const quickDates = () => {
  const today = startOfDay(new Date());
  return [
    { id: 'today', label: 'Today', date: today },
    { id: 'year', label: '1 year ago', date: subYears(today, 1) },
    { id: 'five', label: '5 years ago', date: subYears(today, 5) },
  ];
};

export const relativeDayLabel = (date: Date) => {
  const today = startOfDay(new Date());
  const diff = Math.round((today.getTime() - startOfDay(date).getTime()) / 86_400_000);
  if (diff === 0) return 'today';
  if (diff === 1) return 'yesterday';
  if (diff === -1) return 'tomorrow';
  if (diff > 0 && diff < 30) return `${diff} days ago`;
  const years = Math.round(diff / 365.25);
  if (years === 1) return 'one year ago';
  if (years > 1 && years < 40 && Math.abs(diff - years * 365) < 40) return `${years} years ago`;
  return format(date, 'EEEE');
};

export const longDate = (date: Date) => format(date, 'MMMM d, yyyy');
export const monthTitle = (date: Date) => format(date, 'MMMM yyyy');
export const shortDate = (date: Date) => format(date, 'MMM d');
export const compactDate = (date: Date) => format(date, 'MM.dd.yy');
export const stampDate = (date: Date) => format(date, 'MMM dd yyyy').toUpperCase();
export const tinyDate = (date: Date) => format(date, 'dd / MM / yy');
export const yearOf = (date: Date) => format(date, 'yyyy');
export const monthName = (date: Date) => format(date, 'MMMM');
export const dayOfMonth = (date: Date) => format(date, 'd');
export const weightDate = (date: Date) => `${monthName(date)} ${dayOfMonth(date)}`;
export const bigDateParts = (date: Date) => ({
  month: format(date, 'MMM').toUpperCase(),
  day: format(date, 'dd'),
  year: format(date, 'yyyy'),
});

export { isSameDay, isSameMonth, isToday };
