import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    useCreateNotification,
    useUpdateNotification,
} from "../services/notification.mutations";
import {
    notificationSchema,
    type NotificationFormValues,
} from "../services/notification.schema";
import type { Notification } from "../types";

interface NotificationFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: Notification | null;
}

export function NotificationFormDialog({
    open,
    onOpenChange,
    item,
}: NotificationFormDialogProps) {
    const isEdit = Boolean(item);
    const createMutation = useCreateNotification();
    const updateMutation = useUpdateNotification();
    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const form = useForm<NotificationFormValues>({
        resolver: zodResolver(notificationSchema),
        defaultValues: {
            title: "",
            content: "",
            type: "",
            referenceId: 0,
            publishedAt: "",
            active: true,
        },
    });

    const {
        control,
        register,
        handleSubmit,
        reset,
        setValue,
        formState: { errors },
    } = form;

    const isActive = useWatch({ control, name: "active", defaultValue: true });

    useEffect(() => {
        if (!open) {
            resetCreateMutation();
            resetUpdateMutation();
            return;
        }

        reset({
            title: item?.title ?? "",
            content: item?.content ?? "",
            type: item?.type ?? "",
            referenceId: item?.referenceId ?? 0,
            publishedAt: item?.publishedAt ?? "",
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending = createMutation.isPending || updateMutation.isPending;
    const apiError = createMutation.error ?? updateMutation.error;

    async function onSubmit(values: NotificationFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });
                toast.success("Cập nhật thông báo thành công");
            } else {
                await createMutation.mutateAsync(values);
                toast.success("Thêm thông báo thành công");
            }
            onOpenChange(false);
        } catch {
            // Lỗi được hiển thị từ mutation.error
        }
    }

    return (
        <Dialog
            open={open}
            onOpenChange={(value) => {
                if (!isPending) onOpenChange(value);
            }}
        >
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>
                        {isEdit ? "Cập nhật thông báo" : "Thêm thông báo"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <div className="space-y-2">
                        <Label htmlFor="notification-title">Tiêu đề</Label>
                        <Input
                            id="notification-title"
                            placeholder="Nhập tiêu đề"
                            disabled={isPending}
                            {...register("title")}
                        />
                        {errors.title && (
                            <p className="text-xs text-destructive">
                                {errors.title.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="notification-content">Nội dung</Label>
                        <Input
                            id="notification-content"
                            placeholder="Nhập nội dung"
                            disabled={isPending}
                            {...register("content")}
                        />
                        {errors.content && (
                            <p className="text-xs text-destructive">
                                {errors.content.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="notification-type">Loại</Label>
                        <Input
                            id="notification-type"
                            placeholder="Nhập loại"
                            disabled={isPending}
                            {...register("type")}
                        />
                        {errors.type && (
                            <p className="text-xs text-destructive">
                                {errors.type.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="notification-referenceId">Reference Id</Label>
                        <Input
                            id="notification-referenceId"
                            type="number"
                            disabled={isPending}
                            {...register("referenceId", { valueAsNumber: true })}
                        />
                        {errors.referenceId && (
                            <p className="text-xs text-destructive">
                                {errors.referenceId.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="notification-publishedAt">Published At</Label>
                        <Input
                            id="notification-publishedAt"
                            placeholder="Nhập published at"
                            disabled={isPending}
                            {...register("publishedAt")}
                        />
                        {errors.publishedAt && (
                            <p className="text-xs text-destructive">
                                {errors.publishedAt.message}
                            </p>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="notification-active"
                            checked={isActive}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("active", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="notification-active">Đang hoạt động</Label>
                    </div>

                    {apiError && (
                        <p
                            role="alert"
                            className="rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive"
                        >
                            {apiError instanceof Error
                                ? apiError.message
                                : "Không thể lưu dữ liệu. Vui lòng thử lại."}
                        </p>
                    )}

                    <div className="flex justify-end gap-2 pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={isPending}
                        >
                            Hủy
                        </Button>
                        <Button type="submit" disabled={isPending}>
                            {isPending && (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            )}
                            {isPending
                                ? "Đang lưu..."
                                : isEdit
                                    ? "Cập nhật"
                                    : "Thêm mới"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
