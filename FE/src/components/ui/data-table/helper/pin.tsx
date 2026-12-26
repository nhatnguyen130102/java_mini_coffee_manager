import type { CSSProperties } from "react";
import type { Column, RowData } from "@tanstack/react-table";
import type { DataTableFeatures } from "../data-table-features";

export function getPinningStyles<TData extends RowData>(
    column: Column<DataTableFeatures, TData, unknown>,
    isHeader = false
): CSSProperties {
    const isPinned = column.getIsPinned();
    if (!isPinned) return {};

    const isLastStart =
        isPinned === "start" && column.getIsLastColumn("start");
    const isFirstEnd =
        isPinned === "end" && column.getIsFirstColumn("end");

    return {
        position: "sticky",
        left: isPinned === "start" ? `${column.getStart("start")}px` : undefined,
        right: isPinned === "end" ? `${column.getAfter("end")}px` : undefined,
        zIndex: isHeader ? 40 : 20,
        boxShadow: isLastStart
            ? "2px 0 6px -2px rgba(0, 0, 0, 0.14)"
            : isFirstEnd
              ? "-2px 0 6px -2px rgba(0, 0, 0, 0.14)"
              : undefined,
    };
}
