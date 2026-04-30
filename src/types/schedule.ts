export interface StudentInfo {
  name: string;
  grade: string;
  targetSchool: string;
  scheduleStartDate: string;
  scheduleEndDate: string;
  notes: string;
}

export interface Course {
  id: string;
  subject: string;
  courseName: string;
  startDate: string;
  endDate: string;
  color: string;
  notes: string;
}

export interface WeeklyScheduleWeek {
  index: number;
  weekStart: Date;
  weekEnd: Date;
  label: string;
}

export interface CourseWeekSpan {
  courseId: string;
  startWeekIndex: number;
  endWeekIndex: number;
}

export interface SchedulePreviewRow {
  course: Course;
  filledWeekIndexes: number[];
  warnings: string[];
}

export interface SchedulePreviewData {
  student: StudentInfo;
  weeks: WeeklyScheduleWeek[];
  rows: SchedulePreviewRow[];
  warnings: string[];
}
