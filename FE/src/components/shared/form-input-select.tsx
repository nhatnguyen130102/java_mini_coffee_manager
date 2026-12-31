import { useId, type ComponentProps } from "react";

import {
    Controller,
    get,
    type Control,
    type FieldErrors,
    type FieldValues,
    type Path,
} from "react-hook-form";

import { RefreshCw, Loader2 } from "lucide-react";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { Field, FieldLabel } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SelectOption {
    label: string;
    value: string | number;
    disabled?: boolean;
}

interface FormSelectProps<T extends FieldValues>
    extends Omit<
        ComponentProps<"button">,
        "name" | "children" | "value" | "defaultValue"
    > {
    name: Path<T>;
    label: string;
    control: Control<T>;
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
    control,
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

    const isDisabled = Boolean(disabled || loading || fetchError);

    const describedBy = [
        errorMessage && errorId,
        fetchError && fetchErrorId,
    ]
        .filter(Boolean)
        .join(" ") || undefined;

    return (
        <Field
            data-invalid={!!errorMessage || !!fetchError}
            className="gap-2"
        >
            {/* Label */}
            <FieldLabel
                htmlFor={inputId}
                className="inline-flex w-fit items-center gap-0"
            >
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
            <Controller
                name={name}
                control={control}
                render={({ field }) => (
                    <Select
                        name={field.name}
                        value={
                            field.value === null ||
                                field.value === undefined
                                ? ""
                                : String(field.value)
                        }
                        onValueChange={(value) => {
                            if (value === null || value === "") {
                                field.onChange(
                                    valueAsNumber ? undefined : ""
                                );
                                return;
                            }

                            field.onChange(
                                valueAsNumber
                                    ? Number(value)
                                    : value
                            );
                        }}
                        disabled={isDisabled}
                    >
                        <SelectTrigger
                            {...props}
                            id={inputId}
                            ref={field.ref}
                            onBlur={field.onBlur}
                            aria-invalid={!!errorMessage}
                            aria-required={required}
                            aria-describedby={describedBy}
                            className={cn(
                                "h-9 w-full rounded-lg",
                                "border-input bg-background",
                                "px-3 text-sm font-normal",
                                "shadow-xs transition-colors",
                                "hover:border-primary/40",
                                "focus-visible:border-ring",
                                "focus-visible:ring-3",
                                "focus-visible:ring-ring/20",
                                "dark:bg-input/30",
                                errorMessage &&
                                "border-destructive focus-visible:ring-destructive/20",
                                className
                            )}
                        >
                            {loading ? (
                                <span className="flex items-center gap-2 text-muted-foreground">
                                    <Loader2 className="size-4 animate-spin" />
                                    Đang tải...
                                </span>
                            ) : (
                                <SelectValue placeholder={placeholder}>
                                    {options.find(
                                        (option) => String(option.value) === String(field.value)
                                    )?.label ?? placeholder}
                                </SelectValue>
                            )}
                        </SelectTrigger>

                        <SelectContent
                            align="start"
                            sideOffset={4}
                            className={cn(
                                "max-h-64 rounded-xl",
                                "border-border/60 bg-popover",
                                "p-1 shadow-xl"
                            )}
                        >
                            {options.length === 0 ? (
                                <div className="px-3 py-4 text-center text-sm text-muted-foreground">
                                    Không có dữ liệu
                                </div>
                            ) : (
                                options.map((option) => (
                                    <SelectItem
                                        key={option.value}
                                        value={String(option.value)}
                                        disabled={option.disabled}
                                        className={cn(
                                            "cursor-pointer rounded-md",
                                            "py-2 text-sm",
                                            "focus:bg-accent",
                                            "focus:text-accent-foreground"
                                        )}
                                    >
                                        {option.label}
                                    </SelectItem>
                                ))
                            )}
                        </SelectContent>
                    </Select>
                )}
            />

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
                    className="flex flex-wrap items-center gap-2"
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
                            className="h-7 gap-1.5 rounded-md text-xs"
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