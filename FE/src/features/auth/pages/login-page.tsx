import { Link, useLocation, useNavigate } from "react-router";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { LoginForm } from "@/features/auth/components/login-form";
import { getSafeRedirectPath } from "@/app/router/redirect";

export default function LoginPage() {
    const navigate = useNavigate();
    const location = useLocation();

    const redirectTo = getSafeRedirectPath(location.state);

    function handleLoginSuccess() {
        navigate(redirectTo, { replace: true });
    }

    return (
        <div className="flex w-full flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>
                        Đăng nhập
                    </CardTitle>

                    <CardDescription>
                        Nhập tài khoản nhân viên hoặc quản lý để tiếp tục.
                    </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                    <LoginForm onSuccess={handleLoginSuccess} />

                    <p className="text-center text-sm text-muted-foreground">
                        Chưa có tài khoản?{" "}
                        <Link
                            to="/register"
                            className="font-medium text-primary hover:underline"
                        >
                            Đăng ký
                        </Link>
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
