import { Outlet } from "react-router";

export function AuthLayout() {
    return (
        <div className="flex min-h-svh w-full items-center justify-center bg-muted/30 p-4">
            <div className="w-full max-w-md">
                <div className="mb-8 text-center">
                    <div className="text-3xl font-bold tracking-tight text-foreground">
                        ☕ Coffee Manager
                    </div>

                    <p className="mt-2 text-sm text-muted-foreground">
                        Hệ thống quản lý quán cà phê
                    </p>
                </div>

                <Outlet />
            </div>
        </div>
    );
}