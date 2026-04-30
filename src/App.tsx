import { useMemo, useState } from "react";
import { saveAs } from "file-saver";
import CourseForm from "./components/CourseForm";
import StudentForm from "./components/StudentForm";
import WeeklySchedulePreview from "./components/WeeklySchedulePreview";
import { generateSchedulePreview } from "./lib/scheduleGenerator";
import { renderWeeklyScheduleExcel } from "./renderers/excel";
import type { Course, StudentInfo } from "./types/schedule";

const sampleStudent: StudentInfo = {
  name: "山田 太郎",
  grade: "高2",
  targetSchool: "〇〇大学 理工学部",
  scheduleStartDate: "2026-04-06",
  scheduleEndDate: "2026-07-26",
  notes: "英数を優先して進める",
};

const sampleCourses: Course[] = [
  {
    id: "course-1",
    subject: "数学",
    courseName: "数IIB 標準講座",
    startDate: "2026-04-07",
    endDate: "2026-05-31",
    color: "#4F81BD",
    notes: "",
  },
  {
    id: "course-2",
    subject: "英語",
    courseName: "長文読解トレーニング",
    startDate: "2026-04-20",
    endDate: "2026-06-28",
    color: "#9BBB59",
    notes: "",
  },
  {
    id: "course-3",
    subject: "化学",
    courseName: "理論化学 基礎",
    startDate: "2026-05-11",
    endDate: "2026-07-20",
    color: "#C0504D",
    notes: "",
  },
];

const formatDateStamp = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}${m}${d}`;
};

function App() {
  const [student, setStudent] = useState<StudentInfo>(sampleStudent);
  const [courses, setCourses] = useState<Course[]>(sampleCourses);
  const [isExporting, setIsExporting] = useState(false);

  const preview = useMemo(() => generateSchedulePreview(student, courses), [student, courses]);

  const studentErrors = useMemo(() => {
    const errors: string[] = [];
    if (!student.name.trim()) errors.push("生徒名は必須です。");
    if (!student.scheduleStartDate) errors.push("スケジュール開始日は必須です。");
    if (!student.scheduleEndDate) errors.push("スケジュール終了日は必須です。");
    if (student.scheduleStartDate && student.scheduleEndDate && student.scheduleEndDate < student.scheduleStartDate) {
      errors.push("スケジュール終了日は開始日以降にしてください。");
    }
    return errors;
  }, [student]);

  const courseErrors = useMemo(() => {
    const errors: string[] = [];
    courses.forEach((course, idx) => {
      if (!course.courseName.trim()) {
        errors.push(`${idx + 1}件目の授業: 講座名は必須です。`);
      }
      if (course.startDate && course.endDate && course.endDate < course.startDate) {
        errors.push(`${idx + 1}件目の授業: 終了日は開始日以降にしてください。`);
      }
    });
    return errors;
  }, [courses]);

  const canExport = studentErrors.length === 0 && courseErrors.length === 0 && preview.weeks.length > 0;

  const handleExport = async () => {
    if (!canExport) return;
    setIsExporting(true);
    try {
      const now = new Date();
      const blob = await renderWeeklyScheduleExcel({
        preview,
        generatedAt: now,
      });
      const studentName = student.name.trim() || "生徒名未入力";
      const fileName = `週間学習スケジュール_${studentName}_${formatDateStamp(now)}.xlsx`;
      saveAs(blob, fileName);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <main className="app">
      <header className="header">
        <h1>週間学習スケジュール表ジェネレーター（Mock）</h1>
        <p>入力した授業期間をもとに週単位の横長スケジュールを作成し、Excelで出力します。</p>
      </header>

      <StudentForm value={student} onChange={setStudent} errors={studentErrors} />
      <CourseForm courses={courses} onChange={setCourses} errors={courseErrors} />

      {preview.warnings.length > 0 && (
        <section className="card">
          <h2>警告</h2>
          <ul className="warning-list">
            {preview.warnings.map((warning, idx) => (
              <li key={`${warning}-${idx}`}>{warning}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="card actions">
        <button type="button" disabled={!canExport || isExporting} onClick={handleExport}>
          {isExporting ? "Excel生成中..." : "Excelをダウンロード (.xlsx)"}
        </button>
      </section>

      <WeeklySchedulePreview preview={preview} />
    </main>
  );
}

export default App;
