import { renderWeeklyScheduleMockExcel } from "./mockWeeklyScheduleRenderer";
import { renderWeeklyScheduleTemplateExcel } from "./templateBasedWeeklyScheduleRenderer";
import type { WeeklyScheduleExcelRenderInput, WeeklyScheduleExcelRenderer } from "./types";

export type WeeklyScheduleRendererMode = "mock" | "template";

const rendererMap: Record<WeeklyScheduleRendererMode, WeeklyScheduleExcelRenderer> = {
  mock: renderWeeklyScheduleMockExcel,
  template: renderWeeklyScheduleTemplateExcel,
};

export const renderWeeklyScheduleExcel = async (
  input: WeeklyScheduleExcelRenderInput,
  mode: WeeklyScheduleRendererMode = "mock",
): Promise<Blob> => {
  return rendererMap[mode](input);
};

export * from "./types";
