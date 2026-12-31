import { useId, useState, type ComponentProps } from "react";
import {
    Controller,
    get,
    type Control,
    type FieldValues,
    type Path,
    type UseFormRegister,
    type FieldErrors,
    type RegisterOptions,
} from "react-hook-form";

import { NumericFormat } from "react-number-format";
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
        "name" | "defaultValue"
    > {
    name: Path<T>;
    label: string;
    register: UseFormRegister<T>;
    control?: Control<T>;
    errors?: FieldErrors<T>;
    required?: boolean;
    maskable?: boolean;
    initiallyMasked?: boolean;
    registerOptions?: RegisterOptions<T, Path<T>>;

    // Currency
    isCurrency?: boolean;
    currency?: string;
    decimalScale?: number;
}

export function FormInput<T extends FieldValues>({
    name,
    label,
    register,
    control,
    errors,
    id,
    type = "text",
    required = false,
    maskable = false,
    initiallyMasked = true,
    disabled,
    registerOptions,

    isCurrency = false,
    currency = "₫",
    decimalScale = 2,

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

    const canMask =
        !isCurrency &&
        (type === "password" ||
            (maskable && type === "text"));

    const inputType = canMask
        ? masked
            ? "password"
            : "text"
        : type;

    const commonProps = {
        id: inputId,
        disabled,
        "aria-invalid": !!errorMessage,
        "aria-describedby": errorMessage
            ? errorId
            : undefined,
        "aria-required": required,
    };

    return (
        <Field data-invalid={!!errorMessage}>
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

            <InputGroup>
                {isCurrency ? (
                    control ? (
                        <Controller
                            name={name}
                            control={control}
                            rules={registerOptions}
                            render={({ field }) => (
                                <NumericFormat
                                    {...props}
                                    {...commonProps}
                                    customInput={InputGroupInput}
                                    name={field.name}
                                    value={field.value ?? ""}
                                    getInputRef={field.ref}
                                    onBlur={field.onBlur}
                                    onValueChange={(values) => {
                                        field.onChange(
                                            values.value === ""
                                                ? null
                                                : Number(values.value)
                                        );
                                    }}
                                    valueIsNumericString={false}
                                    thousandSeparator=","
                                    decimalSeparator="."
                                    decimalScale={decimalScale}
                                    allowNegative={false}
                                    allowLeadingZeros={false}
                                    suffix={` ${currency}`}
                                    type="text"
                                    inputMode="decimal"
                                />
                            )}
                        />
                    ) : (
                        <p className="text-sm text-destructive">
                            Currency field requires control.
                        </p>
                    )
                ) : (
                    <InputGroupInput
                        {...props}
                        {...commonProps}
                        type={inputType}
                        required={required}
                        {...register(name, {
                            ...registerOptions,
                            ...(type === "number"
                                ? {
                                    setValueAs: (value) => {
                                        if (
                                            value === "" ||
                                            value == null
                                        ) {
                                            return undefined;
                                        }

                                        const number = Number(value);

                                        return Number.isFinite(number)
                                            ? number
                                            : undefined;
                                    },
                                }
                                : {}),
                        })}
                        onChange={(event) => {
                            if (type === "number") {
                                const value = event.target.value;

                                if (/^0+\d/.test(value)) {
                                    event.target.value =
                                        value.replace(/^0+(?=\d)/, "");
                                }
                            }

                            register(name).onChange(event);
                        }}
                    />
                )}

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