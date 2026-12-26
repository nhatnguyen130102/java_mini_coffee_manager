import { Outlet, Link } from "react-router";
import { ArrowLeft, Coffee } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CashierLayout() {
    return (
        <div className="flex min-h-svh flex-col bg-background">
            <header className="flex h-16 items-center justify-between border-b px-6">
                <div className="flex items-center gap-3">
                    <Coffee className="size-6 text-primary" />

                    <h1 className="text-lg font-bold">
                        Coffee POS
                    </h1>
                </div>

                <Link
                    to="/dashboard"
                    className={cn(
                        buttonVariants({ variant: "outline" }),
                        "gap-2"
                    )}
                >
                    <ArrowLeft className="size-4" />
                    Quản lý
                </Link>
            </header>

            <main className="flex-1">
                <Outlet />
            </main>
        </div>
    );
}