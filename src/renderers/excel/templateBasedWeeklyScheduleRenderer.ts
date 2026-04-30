import type { WeeklyScheduleExcelRenderer } from "./types";

// NOTE:
// 正式テンプレート受領後はこのrendererを実装し、
// index.ts の mode 切替先として差し込む想定です。
export const renderWeeklyScheduleTemplateExcel: WeeklyScheduleExcelRenderer = async () => {
  throw new Error("Template-based renderer is not implemented yet.");
};
