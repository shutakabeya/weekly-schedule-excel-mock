import type { Course } from "../types/schedule";

interface CourseFormProps {
  courses: Course[];
  onChange: (courses: Course[]) => void;
  errors: string[];
}

const createEmptyCourse = (): Course => ({
  id: crypto.randomUUID(),
  subject: "",
  courseName: "",
  startDate: "",
  endDate: "",
  color: "#4F81BD",
  notes: "",
});

const CourseForm = ({ courses, onChange, errors }: CourseFormProps) => {
  const updateCourse = <K extends keyof Course>(id: string, key: K, value: Course[K]) => {
    onChange(courses.map((course) => (course.id === id ? { ...course, [key]: value } : course)));
  };

  const addCourse = () => {
    onChange([...courses, createEmptyCourse()]);
  };

  const removeCourse = (id: string) => {
    onChange(courses.filter((course) => course.id !== id));
  };

  return (
    <section className="card">
      <div className="row">
        <h2>授業情報（映像授業）</h2>
        <button type="button" onClick={addCourse}>
          + 授業追加
        </button>
      </div>

      <div className="courses">
        {courses.map((course) => (
          <div key={course.id} className="course-card">
            <div className="grid three">
              <label>
                科目名
                <input value={course.subject} onChange={(e) => updateCourse(course.id, "subject", e.target.value)} />
              </label>
              <label>
                講座名 *
                <input
                  value={course.courseName}
                  onChange={(e) => updateCourse(course.id, "courseName", e.target.value)}
                />
              </label>
              <label>
                色
                <input type="color" value={course.color} onChange={(e) => updateCourse(course.id, "color", e.target.value)} />
              </label>
              <label>
                開始日
                <input type="date" value={course.startDate} onChange={(e) => updateCourse(course.id, "startDate", e.target.value)} />
              </label>
              <label>
                終了日
                <input type="date" value={course.endDate} onChange={(e) => updateCourse(course.id, "endDate", e.target.value)} />
              </label>
              <label>
                備考
                <input value={course.notes} onChange={(e) => updateCourse(course.id, "notes", e.target.value)} />
              </label>
            </div>

            <div className="row end">
              <button type="button" className="danger" onClick={() => removeCourse(course.id)}>
                削除
              </button>
            </div>
          </div>
        ))}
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

export { createEmptyCourse };
export default CourseForm;
