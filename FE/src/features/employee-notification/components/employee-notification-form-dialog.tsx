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
    useCreateEmployeeNotification,
    useUpdateEmployeeNotification,
} from "../services/employee-notification.mutations";
import {
    employeeNotificationSchema,
    type EmployeeNotificationFormValues,
} from "../services/employee-notification.schema";
import type { EmployeeNotification } from "../types";

interface EmployeeNotificationFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: EmployeeNotification | null;
}

export function EmployeeNotificationFormDialog({
    open,
    onOpenChange,
    item,
}: EmployeeNotificationFormDialogProps) {
    const isEdit = Boolean(item);
    // TODO: Bổ sung chọn quan hệ cho: notification, employee

    const createMutation = useCreateEmployeeNotification();
    const updateMutation = useUpdateEmployeeNotification();
    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const form = useForm<EmployeeNotificationFormValues>({
        resolver: zodResolver(employeeNotificationSchema),
        defaultValues: {
            isRead: false,
            readAt: "",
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

    const watch_isRead = useWatch({ control, name: "isRead", defaultValue: false });
    const isActive = useWatch({ control, name: "active", defaultValue: true });

    useEffect(() => {
        if (!open) {
            resetCreateMutation();
            resetUpdateMutation();
            return;
        }

        reset({
            isRead: Boolean(item?.isRead),
            readAt: item?.readAt ?? "",
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending = createMutation.isPending || updateMutation.isPending;
    const apiError = createMutation.error ?? updateMutation.error;

    async function onSubmit(values: EmployeeNotificationFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });
                toast.success("Cập nhật thông báo nhân viên thành công");
            } else {
                await createMutation.mutateAsync(values);
                toast.success("Thêm thông báo nhân viên thành công");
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
                        {isEdit ? "Cập nhật thông báo nhân viên" : "Thêm thông báo nhân viên"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="employee-notification-isRead"
                            checked={watch_isRead}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("isRead", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="employee-notification-isRead">Đã đọc</Label>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="employee-notification-readAt">Read At</Label>
                        <Input
                            id="employee-notification-readAt"
                            placeholder="Nhập read at"
                            disabled={isPending}
                            {...register("readAt")}
                        />
                        {errors.readAt && (
                            <p className="text-xs text-destructive">
                                {errors.readAt.message}
                            </p>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="employee-notification-active"
                            checked={isActive}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("active", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="employee-notification-active">Đang hoạt động</Label>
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
