import { useId, type ComponentProps } from "react";

import {
    get,
    type FieldValues,
    type Path,
    type UseFormRegister,
    type FieldErrors,
} from "react-hook-form";

import { RefreshCw } from "lucide-react";

import { Field, FieldLabel } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

interface SelectOption {
    label: string;
    value: string | number;
    disabled?: boolean;
}

interface FormSelectProps<T extends FieldValues>
    extends Omit<
        ComponentProps<"select">,
        "name" | "children"
    > {
    name: Path<T>;
    label: string;
    register: UseFormRegister<T>;
    errors?: FieldErrors<T>;

    options: SelectOption[];
    placeholder?: string;

    required?: boolean;
    valueAsNumber?: boolean;

    loading?: boolean;
    fetchError?: string;
    onRetry?: () => void | Promise<unknown>;
}

export function FormSelect<T extends FieldValues>({
    name,
    label,
    register,
    errors,
    options,
    placeholder = "Chọn một giá trị",

    required = false,
    valueAsNumber = false,

    loading = false,
    fetchError,
    onRetry,

    id,
    disabled,
    className,
    ...props
}: FormSelectProps<T>) {
    const generatedId = useId();

    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;
    const fetchErrorId = `${inputId}-fetch-error`;

    const error = errors[name];
    const errorMessage = error?.message
        ? String(error.message)
        : null;


    const isDisabled = disabled || loading || !!fetchError;

    return (
        <Field data-invalid={!!errorMessage || !!fetchError}>
            {/* Label */}
            <FieldLabel htmlFor={inputId} className="inline-flex w-fit items-center gap-0">
                <span>{label}</span>

                {required && (
                    <span
                        className="ml-0.5 text-destructive"
                        aria-hidden="true"
                    >
                        *
                    </span>
                )}
            </FieldLabel>

            {/* Select */}
            <select
                id={inputId}
                disabled={isDisabled}
                required={required}
                aria-required={required}
                aria-invalid={!!errorMessage}
                aria-describedby={
                    [
                        errorMessage && errorId,
                        fetchError && fetchErrorId,
                    ]
                        .filter(Boolean)
                        .join(" ") || undefined
                }
                className={`
                    flex h-8 w-full rounded-lg border border-input
                    bg-transparent px-2.5 py-1 text-sm outline-none
                    focus-visible:border-ring
                    focus-visible:ring-3
                    focus-visible:ring-ring/50
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                    dark:bg-input/30
                    ${className ?? ""}
                `}
                {...register(name, { valueAsNumber })}
                {...props}
            >
                <option value={valueAsNumber ? 0 : ""}>
                    {loading ? "Đang tải..." : placeholder}
                </option>

                {options.map((option) => (
                    <option
                        key={option.value}
                        value={option.value}
                        disabled={option.disabled}
                    >
                        {option.label}
                    </option>
                ))}
            </select>

            {/* Validation error */}
            {errorMessage && (
                <p
                    id={errorId}
                    role="alert"
                    className="text-xs text-destructive"
                >
                    {errorMessage}
                </p>
            )}

            {/* Fetch error + Retry */}
            {fetchError && (
                <div
                    id={fetchErrorId}
                    className="flex items-center gap-2"
                >
                    <p
                        role="alert"
                        className="text-xs text-destructive"
                    >
                        {fetchError}
                    </p>

                    {onRetry && (
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={loading}
                            onClick={() => {
                                void onRetry();
                            }}
                        >
                            <RefreshCw className="size-3" />
                            Thử lại
                        </Button>
                    )}
                </div>
            )}
        </Field>
    );
}