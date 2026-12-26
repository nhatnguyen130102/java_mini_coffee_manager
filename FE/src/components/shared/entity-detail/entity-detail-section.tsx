import type {
    DetailSection,
} from "./entity-detail.types";

import { EntityDetailField } from "./entity-detail-field";

interface Props<T> {
    section: DetailSection<T>;
    record: T;
}

export function EntityDetailSection<T>({
    section,
    record,
}: Props<T>) {
    return (
        <section className="space-y-3">
            <h3 className="text-sm font-semibold">
                {section.title}
            </h3>

            <div className="rounded-xl border bg-card px-4">
                {section.fields.map((field) => (
                    <EntityDetailField
                        key={String(field.key)}
                        field={field}
                        record={record}
                    />
                ))}
            </div>
        </section>
    );
}