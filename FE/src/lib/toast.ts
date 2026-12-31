import { toast as shadcnToast } from "@/components/ui/toast";

type ToastOptions = {
    description?: string;
    duration?: number;
};

type ToastMessage = string;

const createToast = (
    type: "success" | "error" | "warning" | "info",
    message: ToastMessage,
    options?: ToastOptions
) => {
    return shadcnToast.add({
        type,
        title: message,
        description: options?.description,
        timeout: options?.duration ?? 4000,
        ...(type === "error" ? { priority: "high" as const } : {}),
    });
};

export const toast = {
    success: (message: string, options?: ToastOptions) =>
        createToast("success", message, options),

    error: (message: string, options?: ToastOptions) =>
        createToast("error", message, options),

    warning: (message: string, options?: ToastOptions) =>
        createToast("warning", message, options),

    info: (message: string, options?: ToastOptions) =>
        createToast("info", message, options),

    message: (message: string, options?: ToastOptions) =>
        shadcnToast.add({
            title: message,
            description: options?.description,
            timeout: options?.duration ?? 4000,
        }),

    promise: <T,>(
        promise: Promise<T>,
        options: {
            loading: string;
            success: string | ((data: T) => string);
            error: string | ((error: unknown) => string);
        }
    ) =>
        shadcnToast.promise(promise, options),

    dismiss: (id: Parameters<typeof shadcnToast.close>[0]) =>
        shadcnToast.close(id),
};