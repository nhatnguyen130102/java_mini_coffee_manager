import { useId, useState, type ComponentProps } from "react";
import {
    get,
    type FieldValues,
    type Path,
    type UseFormRegister,
    type FieldErrors,
    type RegisterOptions,
} from "react-hook-form";

import { Eye, EyeOff } from "lucide-react";

import { Field, FieldLabel } from "@/components/ui/field";

import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
} from "@/components/ui/input-group";

interface FormInputProps<T extends FieldValues>
    extends Omit<
        ComponentProps<typeof InputGroupInput>,
        "name"
    > {
    name: Path<T>;
    label: string;
    register: UseFormRegister<T>;
    errors?: FieldErrors<T>;
    required?: boolean;
    maskable?: boolean;
    initiallyMasked?: boolean;
    registerOptions?: RegisterOptions<T, Path<T>>;
}

export function FormInput<T extends FieldValues>({
    name,
    label,
    register,
    errors,
    id,
    type = "text",
    required = false,
    maskable = false,
    initiallyMasked = true,
    disabled,
    ...props
}: FormInputProps<T>) {
    const generatedId = useId();

    const [masked, setMasked] = useState(initiallyMasked);

    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;

    // Hỗ trợ nested fields
    const error = errors[name];
    const errorMessage = error?.message
        ? String(error.message)
        : null;

    // Chỉ cho phép mask với text/password
    const canMask =
        type === "password" ||
        (maskable && type === "text");

    const inputType = canMask
        ? masked
            ? "password"
            : "text"
        : type;

    return (
        <Field data-invalid={!!errorMessage}>
            {/* Label */}
            <FieldLabel htmlFor={inputId}>
                <span>
                    {label}
                    {required && (
                        <span className="ml-0.5 text-destructive" aria-hidden="true">
                            *
                        </span>
                    )}
                </span>
            </FieldLabel>

            {/* Input */}
            <InputGroup>
                <InputGroupInput
                    id={inputId}
                    type={inputType}
                    required={required}
                    aria-required={required}
                    aria-invalid={!!errorMessage}
                    aria-describedby={
                        errorMessage ? errorId : undefined
                    }
                    disabled={disabled}
                    {...register(name)}
                    {...props}
                />

                {/* Show / Hide password */}
                {canMask && (
                    <InputGroupAddon align="inline-end">
                        <InputGroupButton
                            type="button"
                            size="icon-xs"
                            variant="ghost"
                            disabled={disabled}
                            onClick={() =>
                                setMasked((prev) => !prev)
                            }
                            aria-label={
                                masked
                                    ? "Hiện giá trị"
                                    : "Ẩn giá trị"
                            }
                            aria-pressed={!masked}
                        >
                            {masked ? (
                                <Eye className="size-4" />
                            ) : (
                                <EyeOff className="size-4" />
                            )}
                        </InputGroupButton>
                    </InputGroupAddon>
                )}
            </InputGroup>

            {/* Error message */}
            {errorMessage && (
                <p
                    id={errorId}
                    role="alert"
                    className="text-xs text-destructive"
                >
                    {errorMessage}
                </p>
            )}
        </Field>
    );
}