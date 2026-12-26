import type { ReactNode } from "react";

export type DetailFieldType =
    | "text"
    | "number"
    | "boolean"
    | "date"
    | "datetime"
    | "badge";

export interface DetailField<T> {
    key: keyof T | string;
    label: string;
    type?: DetailFieldType;

    // Hỗ trợ nested object: role.name
    path?: string;

    // Custom render nếu cần
    render?: (value: unknown, record: T) => ReactNode;
}

export interface DetailSection<T> {
    title: string;
    fields: DetailField<T>[];
}

export interface EntityDetailConfig<T> {
    title: string;
    description?: string;
    sections: DetailSection<T>[];
}