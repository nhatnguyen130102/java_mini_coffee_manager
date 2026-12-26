import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Field,
    FieldError,
    FieldGroup,
} from "@/components/ui/field";

import type { ApiError } from "@/types/api.types";
import { useLoginMutation } from "..";
import {
    loginSchema,
    type LoginFormValues,
} from "../services/login.schema";
import { FormInput } from "@/components/shared/form-input";


interface LoginFormProps {
    onSuccess?: () => void;
}

export function LoginForm({ onSuccess }: LoginFormProps) {
    const loginMutation = useLoginMutation();

    const form = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            usernameOrEmail: "",
            password: "",
        },
        mode: "onSubmit",
    });

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = form;

    const isSubmitting = loginMutation.isPending;

    const apiErrorMessage =
        (loginMutation.error as ApiError | null)?.message;

    function onSubmit(values: LoginFormValues) {
        loginMutation.mutate(
            {
                usernameOrEmail: values.usernameOrEmail.trim(),
                password: values.password,
            },
            {
                onSuccess: () => {
                    onSuccess?.();
                },
            }
        );
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
            noValidate
        >
            <FieldGroup>
                {/* Username / Email */}
                <FormInput<LoginFormValues>
                    name="usernameOrEmail"
                    label="Tên đăng nhập"
                    placeholder="Nhập tên đăng nhập"
                    autoComplete="off"
                    disabled={isSubmitting}
                    register={register}
                    errors={errors}
                />

                {/* Password */}
                <FormInput<LoginFormValues>
                    name="password"
                    label="Mật khẩu"
                    type="password"
                    placeholder="******"
                    maskable
                    autoComplete="off"
                    register={register}
                    errors={errors}
                />

                {/* API Error */}
                {apiErrorMessage && (
                    <FieldError
                        role="alert"
                        className="rounded-md border border-destructive/40 bg-destructive/10 p-3"
                    >
                        {apiErrorMessage}
                    </FieldError>
                )}

                <Field>
                    <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting && <Loader2 className="size-4 animate-spin" />}
                        {isSubmitting ? "Đang đăng nhập..." : "Đăng nhập"}
                    </Button>
                </Field>
            </FieldGroup>
        </form>
    );
}
