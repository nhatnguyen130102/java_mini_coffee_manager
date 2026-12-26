import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import {
    registerSchema,
    type RegisterFormValues,
} from "../services/register.schema";
import { FormInput } from "@/components/shared/form-input";

interface RegisterFormProps {
    onSubmit: (values: Omit<RegisterFormValues, "confirmPassword">) => void;
    isPending?: boolean;
    apiError?: string | null;
}

export function RegisterForm({
    onSubmit,
    isPending = false,
    apiError,
}: RegisterFormProps) {
    const [showPassword, setShowPassword] = useState(false);

    const form = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            username: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
    });

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = form;

    function submit(values: RegisterFormValues) {
        const { confirmPassword: _confirmPassword, ...payload } = values;
        void _confirmPassword;
        onSubmit(payload);
    }

    return (
        <form onSubmit={handleSubmit(submit)} noValidate>
            <FieldGroup>
                <FormInput<RegisterFormValues>
                    name="username"
                    label="Tên đăng nhập"
                    placeholder="Nhập tên đăng nhập"
                    autoComplete="off"
                    disabled={isPending}
                    register={register}
                    errors={errors}
                />

                <FormInput<RegisterFormValues>
                    name="email"
                    label="Email"
                    placeholder="a@gmail.com"
                    autoComplete="off"
                    disabled={isPending}
                    register={register}
                    errors={errors}
                />

                <FormInput<RegisterFormValues>
                    name="password"
                    label="Mật khẩu"
                    type="password"
                    maskable
                    autoComplete="off"
                    placeholder="******"
                    register={register}
                    errors={errors}
                />

                <FormInput<RegisterFormValues>
                    name="confirmPassword"
                    label="Nhập lại mật khẩu"
                    type="password"
                    maskable
                    autoComplete="off"
                    placeholder="******"
                    register={register}
                    errors={errors}
                />

                {apiError && (
                    <FieldError role="alert">{apiError}</FieldError>
                )}

                <Field>
                    <Button type="submit" disabled={isPending}>
                        {isPending && <Loader2 className="size-4 animate-spin" />}
                        {isPending ? "Đang đăng ký..." : "Đăng ký"}
                    </Button>
                </Field>
            </FieldGroup>
        </form>
    );
}