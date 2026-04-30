import ExcelJS from "exceljs";
import type { FillPattern } from "exceljs";
import type { WeeklyScheduleExcelRenderer } from "./types";

const borderStyle = {
  top: { style: "thin" },
  left: { style: "thin" },
  bottom: { style: "thin" },
  right: { style: "thin" },
} as const;

const buildSolidFill = (hex: string): FillPattern => ({
  type: "pattern",
  pattern: "solid",
  fgColor: { argb: `FF${hex.replace("#", "").toUpperCase()}` },
});

const headerFill: FillPattern = {
  type: "pattern",
  pattern: "solid",
  fgColor: { argb: "FFE9EEF9" },
};

const normalizeHex = (value: string): string => {
  const raw = value.trim();
  if (!raw) return "4F81BD";
  const normalized = raw.startsWith("#") ? raw.slice(1) : raw;
  return /^[0-9a-fA-F]{6}$/.test(normalized) ? normalized : "4F81BD";
};

export const renderWeeklyScheduleMockExcel: WeeklyScheduleExcelRenderer = async ({ preview, generatedAt }) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("週間スケジュール");

  const totalWeekColumns = preview.weeks.length;
  const labelColumn = 1;
  const weekStartColumn = 2;

  worksheet.getColumn(labelColumn).width = 32;
  for (let col = weekStartColumn; col < weekStartColumn + totalWeekColumns; col += 1) {
    worksheet.getColumn(col).width = 13;
  }

  worksheet.mergeCells(1, 1, 1, weekStartColumn + totalWeekColumns - 1);
  const titleCell = worksheet.getCell(1, 1);
  titleCell.value = "週間学習スケジュール表";
  titleCell.font = { bold: true, size: 18 };
  titleCell.alignment = { horizontal: "center", vertical: "middle" };
  worksheet.getRow(1).height = 30;

  const studentRows: Array<[string, string]> = [
    ["生徒名", preview.student.name],
    ["学年", preview.student.grade],
    ["志望校", preview.student.targetSchool],
    ["期間", `${preview.student.scheduleStartDate} 〜 ${preview.student.scheduleEndDate}`],
    ["備考", preview.student.notes || "-"],
  ];

  studentRows.forEach(([label, value], idx) => {
    const row = 3 + idx;
    worksheet.getCell(row, 1).value = label;
    worksheet.getCell(row, 2).value = value;
    worksheet.getCell(row, 1).font = { bold: true };
    worksheet.getCell(row, 1).fill = headerFill;
    worksheet.getCell(row, 1).border = borderStyle;
    worksheet.getCell(row, 2).border = borderStyle;
    worksheet.mergeCells(row, 2, row, weekStartColumn + totalWeekColumns - 1);
  });

  const headerRowIdx = 10;
  worksheet.getCell(headerRowIdx, 1).value = "科目 / 講座名";
  worksheet.getCell(headerRowIdx, 1).fill = headerFill;
  worksheet.getCell(headerRowIdx, 1).alignment = { horizontal: "center", vertical: "middle" };
  worksheet.getCell(headerRowIdx, 1).font = { bold: true };
  worksheet.getCell(headerRowIdx, 1).border = borderStyle;

  preview.weeks.forEach((week, i) => {
    const cell = worksheet.getCell(headerRowIdx, weekStartColumn + i);
    cell.value = week.label;
    cell.fill = headerFill;
    cell.font = { bold: true };
    cell.alignment = { horizontal: "center", vertical: "middle", wrapText: true };
    cell.border = borderStyle;
  });

  preview.rows.forEach((row, rowIdx) => {
    const targetRow = headerRowIdx + 1 + rowIdx;
    const titleCellRef = worksheet.getCell(targetRow, 1);
    titleCellRef.value = `${row.course.subject} / ${row.course.courseName}`;
    titleCellRef.alignment = { horizontal: "left", vertical: "middle" };
    titleCellRef.border = borderStyle;
    worksheet.getRow(targetRow).height = 24;

    for (let i = 0; i < preview.weeks.length; i += 1) {
      const cell = worksheet.getCell(targetRow, weekStartColumn + i);
      cell.border = borderStyle;
      cell.alignment = { horizontal: "center", vertical: "middle" };
    }

    row.filledWeekIndexes.forEach((weekIndex) => {
      const cell = worksheet.getCell(targetRow, weekStartColumn + weekIndex);
      cell.fill = buildSolidFill(normalizeHex(row.course.color));
      cell.value = "●";
      cell.font = { color: { argb: "FFFFFFFF" }, bold: true };
    });
  });

  const footerRow = headerRowIdx + preview.rows.length + 2;
  worksheet.mergeCells(footerRow, 1, footerRow, weekStartColumn + totalWeekColumns - 1);
  worksheet.getCell(footerRow, 1).value = `生成日時: ${generatedAt.toLocaleString("ja-JP")}`;
  worksheet.getCell(footerRow, 1).font = { size: 10, color: { argb: "FF666666" } };

  const buffer = await workbook.xlsx.writeBuffer();
  return new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
};
