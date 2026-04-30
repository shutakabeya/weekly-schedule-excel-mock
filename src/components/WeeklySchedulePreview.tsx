import type { SchedulePreviewData } from "../types/schedule";

interface WeeklySchedulePreviewProps {
  preview: SchedulePreviewData;
}

const WeeklySchedulePreview = ({ preview }: WeeklySchedulePreviewProps) => {
  return (
    <section className="card">
      <h2>週単位スケジュール プレビュー</h2>
      <div className="preview-scroll">
        <table className="schedule-table">
          <thead>
            <tr>
              <th>科目 / 講座名</th>
              {preview.weeks.map((week) => (
                <th key={week.index}>{week.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {preview.rows.map((row) => (
              <tr key={row.course.id}>
                <th>{`${row.course.subject} / ${row.course.courseName}`}</th>
                {preview.weeks.map((week) => {
                  const isFilled = row.filledWeekIndexes.includes(week.index);
                  return (
                    <td
                      key={`${row.course.id}-${week.index}`}
                      style={{
                        backgroundColor: isFilled ? row.course.color : "transparent",
                        color: isFilled ? "#ffffff" : "inherit",
                      }}
                    >
                      {isFilled ? "●" : ""}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default WeeklySchedulePreview;
