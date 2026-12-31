import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { formatDate, formatDateTime } from "@/lib/format";

import type {
    DetailField,
} from "./entity-detail.types";
import { Check, X } from "lucide-react";

function getNestedValue(
    object: unknown,
    path: string
): unknown {
    return path.split(".").reduce<unknown>((value, key) => {
        if (
            value === null ||
            typeof value !== "object"
        ) {
            return undefined;
        }

        return (value as Record<string, unknown>)[key];
    }, object);
}

function formatValue(value: unknown, type?: string) {
    if (value === null || value === undefined || value === "") {
        return "--";
    }

    switch (type) {
        case "boolean":
            return (
                <Badge variant={value ? "secondary" : "secondary"}>
                    {value ? (
                        <Check className="h-4 w-4 text-green-500" />
                    ) : (
                        <X className="h-4 w-4 text-red-500" />
                    )}
                </Badge>
            );

        case "date":
            return formatDate(String(value));

        case "datetime":
            return formatDateTime(String(value));

        case "badge":
            return (
                <Badge variant="outline">
                    {String(value)}
                </Badge>
            );

        default:
            return String(value);
    }
}

interface Props<T> {
    field: DetailField<T>;
    record: T;
}

export function EntityDetailField<T>({
    field,
    record,
}: Props<T>) {
    const value = getNestedValue(
        record,
        field.path ?? String(field.key)
    );

    return (
        <>
            <div className="grid grid-cols-3 gap-4 py-3 text-sm">
                <div className="text-muted-foreground">
                    {field.label}
                </div>

                <div className="col-span-2 break-words font-medium">
                    {field.render
                        ? field.render(value, record)
                        : formatValue(value, field.type)}
                </div>
            </div>

            <Separator />
        </>
    );
}