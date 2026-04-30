import type { SchedulePreviewData } from "../../types/schedule";

export interface WeeklyScheduleExcelRenderInput {
  preview: SchedulePreviewData;
  generatedAt: Date;
}

export type WeeklyScheduleExcelRenderer = (
  input: WeeklyScheduleExcelRenderInput,
) => Promise<Blob>;
