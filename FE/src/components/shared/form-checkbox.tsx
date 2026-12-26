import { useId, type ComponentProps } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";

interface FormCheckboxProps
    extends Omit<
        ComponentProps<typeof Checkbox>,
        "id" | "checked" | "onCheckedChange"
    > {
    id?: string;
    name: string;
    label: string;
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    required?: boolean;
    error?: string;
}

export function FormCheckbox({
    id,
    name,
    label,
    checked,
    onCheckedChange,
    required = false,
    error,
    disabled,
    ...props
}: FormCheckboxProps) {
    const generatedId = useId();

    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;

    return (
        <Field data-invalid={!!error}>
            <div className="flex items-center gap-2">
                <Checkbox
                    id={inputId}
                    name={name}
                    checked={checked}
                    disabled={disabled}
                    required={required}
                    aria-required={required}
                    aria-invalid={!!error}
                    aria-describedby={
                        error ? errorId : undefined
                    }
                    onCheckedChange={(value) =>
                        onCheckedChange(value === true)
                    }
                    {...props}
                />

                <FieldLabel htmlFor={inputId}>
                    <span>
                        {label}

                        {required && (
                            <span
                                className="ml-0.5 text-destructive"
                                aria-hidden="true"
                            >
                                *
                            </span>
                        )}
                    </span>
                </FieldLabel>
            </div>

            {error && (
                <p
                    id={errorId}
                    role="alert"
                    className="text-xs text-destructive"
                >
                    {error}
                </p>
            )}
        </Field>
    );
}