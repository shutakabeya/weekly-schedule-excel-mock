import type { Course, SchedulePreviewData, SchedulePreviewRow, StudentInfo, WeeklyScheduleWeek } from "../types/schedule";
import { addWeeks, clampDate, diffInWeeks, endOfWeek, formatWeekLabel, startOfWeek, toDate } from "./dateUtils";

export interface WeeklyGenerationResult {
  weeks: WeeklyScheduleWeek[];
  warnings: string[];
}

const getFilledWeekIndexes = (
  course: Course,
  firstWeekStart: Date,
  scheduleStart: Date,
  scheduleEnd: Date,
): { filledWeekIndexes: number[]; warnings: string[] } => {
  const warnings: string[] = [];
  const rawStart = toDate(course.startDate);
  const rawEnd = toDate(course.endDate);

  let normalizedStart = rawStart;
  let normalizedEnd = rawEnd;

  if (rawEnd < rawStart) {
    warnings.push(`講座「${course.courseName}」は終了日が開始日より前のため、開始日に揃えました。`);
    normalizedEnd = rawStart;
  }

  if (normalizedEnd < scheduleStart || normalizedStart > scheduleEnd) {
    warnings.push(`講座「${course.courseName}」は期間外のためプレビュー対象外です。`);
    return { filledWeekIndexes: [], warnings };
  }

  const clampedStart = clampDate(normalizedStart, scheduleStart, scheduleEnd);
  const clampedEnd = clampDate(normalizedEnd, scheduleStart, scheduleEnd);

  if (clampedStart.getTime() !== normalizedStart.getTime() || clampedEnd.getTime() !== normalizedEnd.getTime()) {
    warnings.push(`講座「${course.courseName}」の期間が全体期間外のため、範囲内に補正して表示します。`);
  }

  const startIdx = Math.max(0, diffInWeeks(startOfWeek(clampedStart), firstWeekStart));
  const endIdx = Math.max(0, diffInWeeks(startOfWeek(clampedEnd), firstWeekStart));

  const filledWeekIndexes: number[] = [];
  for (let i = startIdx; i <= endIdx; i += 1) {
    filledWeekIndexes.push(i);
  }

  return { filledWeekIndexes, warnings };
};

export const generateWeeks = (scheduleStartDate: string, scheduleEndDate: string): WeeklyGenerationResult => {
  const warnings: string[] = [];
  const startDate = toDate(scheduleStartDate);
  const endDate = toDate(scheduleEndDate);

  if (endDate < startDate) {
    warnings.push("スケジュール終了日は開始日より後にしてください。");
    return { weeks: [], warnings };
  }

  const firstWeekStart = startOfWeek(startDate);
  const lastWeekStart = startOfWeek(endDate);
  const weekCount = diffInWeeks(lastWeekStart, firstWeekStart) + 1;

  const weeks: WeeklyScheduleWeek[] = Array.from({ length: weekCount }, (_, index) => {
    const weekStart = addWeeks(firstWeekStart, index);
    return {
      index,
      weekStart,
      weekEnd: endOfWeek(weekStart),
      label: formatWeekLabel(weekStart),
    };
  });

  return { weeks, warnings };
};

export const generateSchedulePreview = (student: StudentInfo, courses: Course[]): SchedulePreviewData => {
  const weekly = generateWeeks(student.scheduleStartDate, student.scheduleEndDate);
  const rows: SchedulePreviewRow[] = [];
  const allWarnings = [...weekly.warnings];

  if (weekly.weeks.length === 0) {
    return {
      student,
      weeks: [],
      rows: [],
      warnings: allWarnings,
    };
  }

  const scheduleStart = toDate(student.scheduleStartDate);
  const scheduleEnd = toDate(student.scheduleEndDate);
  const firstWeekStart = weekly.weeks[0].weekStart;

  courses.forEach((course) => {
    const courseWarnings: string[] = [];
    if (!course.courseName.trim()) {
      courseWarnings.push("講座名が未入力です。");
    }

    const span = getFilledWeekIndexes(course, firstWeekStart, scheduleStart, scheduleEnd);
    courseWarnings.push(...span.warnings);

    rows.push({
      course,
      filledWeekIndexes: span.filledWeekIndexes.filter((idx) => idx < weekly.weeks.length),
      warnings: courseWarnings,
    });
  });

  rows.forEach((row) => {
    allWarnings.push(...row.warnings);
  });

  return {
    student,
    weeks: weekly.weeks,
    rows,
    warnings: allWarnings,
  };
};
