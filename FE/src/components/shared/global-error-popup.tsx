import { useCallback, useEffect, useState } from "react";
import { apiErrorManager, type GlobalError } from "@/lib/api/api-error-manager";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const DEFAULT_COUNTDOWN_SECONDS = 10;

export default function GlobalErrorPopup({
    countdownSeconds = DEFAULT_COUNTDOWN_SECONDS,
}: {
    countdownSeconds?: number;
}) {
    const [error, setError] = useState<GlobalError | null>(null);
    const [remaining, setRemaining] = useState<number>(countdownSeconds);

    useEffect(() => {
        return apiErrorManager.subscribe((nextError) => {
            setError(nextError);
            if (nextError) {
                setRemaining(countdownSeconds);
            }
        });
    }, [countdownSeconds]);

    const handleRedirect = useCallback(() => {
        if (!error) return;

        const redirectTo = error.redirectTo;
        apiErrorManager.clear();
        window.location.replace(redirectTo);
    }, [error]);

    useEffect(() => {
        if (!error) return;

        if (remaining <= 0) {
            handleRedirect();
            return;
        }

        const timer = window.setTimeout(() => {
            setRemaining((prev) => prev - 1);
        }, 1000);

        return () => window.clearTimeout(timer);
    }, [error, remaining, handleRedirect]);

    const getIconConfig = (status?: number) => {
        if (status === 401) {
            return {
                bg: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
                svg: (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                    </svg>
                ),
            };
        }
        if (status === 403) {
            return {
                bg: "bg-destructive/10 text-destructive",
                svg: (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636" />
                    </svg>
                ),
            };
        }
        return {
            bg: "bg-muted text-muted-foreground",
            svg: (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
                </svg>
            ),
        };
    };

    const icon = getIconConfig(error?.status);
    const actionLabel =
        error?.redirectTo === "/login" ? "Đăng nhập lại" : "Về trang Dashboard";

    return (
        <AlertDialog
            open={Boolean(error)}
            onOpenChange={(open) => {
                if (!open && error) {
                    handleRedirect();
                }
            }}
        >
            <AlertDialogContent className="max-w-sm gap-5 rounded-2xl p-4 text-center sm:max-w-sm">
                <AlertDialogHeader className="items-center space-y-3 text-center">
                    <div
                        className={`flex h-11 w-11 items-center justify-center rounded-full ${icon.bg}`}
                    >
                        {icon.svg}
                    </div>
                    <AlertDialogTitle className="text-lg font-semibold">
                        {error?.title}
                    </AlertDialogTitle>
                    <AlertDialogDescription className="text-sm leading-relaxed">
                        {error?.message}
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <p className="text-xs text-muted-foreground tabular-nums">
                    Tự động chuyển hướng sau{" "}
                    <span className="font-medium text-foreground">
                        {Math.max(remaining, 0)}s
                    </span>
                </p>

                <AlertDialogFooter className="sm:justify-center">
                    <AlertDialogAction
                        type="button"
                        onClick={handleRedirect}
                        className="w-full"
                    >
                        {actionLabel}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}