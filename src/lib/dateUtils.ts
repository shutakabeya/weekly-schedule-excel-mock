const MS_PER_DAY = 24 * 60 * 60 * 1000;

// JavaScript Date#getDay(): Sunday=0, Monday=1
export const WEEK_START_DAY = 1;

export const toDate = (isoDate: string): Date => {
  const date = new Date(`${isoDate}T00:00:00`);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
};

export const formatDateToInput = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

export const formatWeekLabel = (weekStart: Date): string => {
  return `${weekStart.getMonth() + 1}/${weekStart.getDate()}週`;
};

export const startOfWeek = (date: Date, weekStartDay = WEEK_START_DAY): Date => {
  const normalized = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = normalized.getDay();
  const diff = (day - weekStartDay + 7) % 7;
  normalized.setDate(normalized.getDate() - diff);
  return normalized;
};

export const endOfWeek = (date: Date, weekStartDay = WEEK_START_DAY): Date => {
  const start = startOfWeek(date, weekStartDay);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  return end;
};

export const addDays = (date: Date, days: number): Date => {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
};

export const addWeeks = (date: Date, weeks: number): Date => addDays(date, weeks * 7);

export const clampDate = (date: Date, min: Date, max: Date): Date => {
  if (date < min) return new Date(min);
  if (date > max) return new Date(max);
  return new Date(date);
};

export const diffInWeeks = (left: Date, right: Date): number => {
  const diffMs = left.getTime() - right.getTime();
  return Math.floor(diffMs / (7 * MS_PER_DAY));
};
