import { Link, useNavigate } from "react-router";
import { useState } from "react";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { RegisterForm } from "@/features/auth/components/register-form";
import type { RegisterFormValues } from "../services/register.schema";
import { useRegisterMutation } from "..";


export default function RegisterPage() {
    const navigate = useNavigate();
    const registerMutation = useRegisterMutation();
    const [apiError, setApiError] = useState<string | null>(null);

    function handleRegister(
        values: Omit<RegisterFormValues, "confirmPassword">
    ) {
        setApiError(null);

        registerMutation.mutate(values, {
            onSuccess: () => {
                navigate("/login", { replace: true });
            },
            onError: (error) => {
                setApiError(
                    error instanceof Error
                        ? error.message
                        : "Đăng ký thất bại. Vui lòng thử lại."
                );
            },
        });
    }

    return (
        <div className="flex w-full flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Tạo tài khoản</CardTitle>

                    <CardDescription>
                        Nhập thông tin để đăng ký tài khoản.
                    </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                    <RegisterForm
                        onSubmit={handleRegister}
                        isPending={registerMutation.isPending}
                        apiError={apiError}
                    />

                    <p className="text-center text-sm text-muted-foreground">
                        Đã có tài khoản?{" "}
                        <Link
                            to="/login"
                            className="font-medium text-primary hover:underline"
                        >
                            Đăng nhập
                        </Link>
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}