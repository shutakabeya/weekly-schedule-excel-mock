import type { StudentInfo } from "../types/schedule";

interface StudentFormProps {
  value: StudentInfo;
  onChange: (value: StudentInfo) => void;
  errors: string[];
}

const StudentForm = ({ value, onChange, errors }: StudentFormProps) => {
  const updateField = <K extends keyof StudentInfo>(key: K, fieldValue: StudentInfo[K]) => {
    onChange({ ...value, [key]: fieldValue });
  };

  return (
    <section className="card">
      <h2>生徒情報</h2>
      <div className="grid two">
        <label>
          生徒名 *
          <input
            value={value.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="山田 太郎"
          />
        </label>
        <label>
          学年
          <input value={value.grade} onChange={(e) => updateField("grade", e.target.value)} placeholder="高2" />
        </label>
        <label>
          志望校
          <input
            value={value.targetSchool}
            onChange={(e) => updateField("targetSchool", e.target.value)}
            placeholder="〇〇大学"
          />
        </label>
        <label>
          備考
          <input value={value.notes} onChange={(e) => updateField("notes", e.target.value)} placeholder="自習重視" />
        </label>
        <label>
          スケジュール開始日 *
          <input
            type="date"
            value={value.scheduleStartDate}
            onChange={(e) => updateField("scheduleStartDate", e.target.value)}
          />
        </label>
        <label>
          スケジュール終了日 *
          <input
            type="date"
            value={value.scheduleEndDate}
            onChange={(e) => updateField("scheduleEndDate", e.target.value)}
          />
        </label>
      </div>

      {errors.length > 0 && (
        <ul className="error-list">
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default StudentForm;
