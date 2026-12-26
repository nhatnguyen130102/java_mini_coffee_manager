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
    useCreateWorkShift,
    useUpdateWorkShift,
} from "../services/work-shift.mutations";
import {
    workShiftSchema,
    type WorkShiftFormValues,
} from "../services/work-shift.schema";
import type { WorkShift } from "../types";

interface WorkShiftFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: WorkShift | null;
}

export function WorkShiftFormDialog({
    open,
    onOpenChange,
    item,
}: WorkShiftFormDialogProps) {
    const isEdit = Boolean(item);
    const createMutation = useCreateWorkShift();
    const updateMutation = useUpdateWorkShift();
    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const form = useForm<WorkShiftFormValues>({
        resolver: zodResolver(workShiftSchema),
        defaultValues: {
            name: "",
            startTime: "",
            endTime: "",
            breakMinutes: 0,
            shiftAllowance: 0,
            description: "",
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
            name: item?.name ?? "",
            startTime: item?.startTime ?? "",
            endTime: item?.endTime ?? "",
            breakMinutes: item?.breakMinutes ?? 0,
            shiftAllowance: item?.shiftAllowance ?? 0,
            description: item?.description ?? "",
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending = createMutation.isPending || updateMutation.isPending;
    const apiError = createMutation.error ?? updateMutation.error;

    async function onSubmit(values: WorkShiftFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });
                toast.success("Cập nhật ca làm việc thành công");
            } else {
                await createMutation.mutateAsync(values);
                toast.success("Thêm ca làm việc thành công");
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
                        {isEdit ? "Cập nhật ca làm việc" : "Thêm ca làm việc"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <div className="space-y-2">
                        <Label htmlFor="work-shift-name">Tên</Label>
                        <Input
                            id="work-shift-name"
                            placeholder="Nhập tên"
                            disabled={isPending}
                            {...register("name")}
                        />
                        {errors.name && (
                            <p className="text-xs text-destructive">
                                {errors.name.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="work-shift-startTime">Giờ bắt đầu</Label>
                        <Input
                            id="work-shift-startTime"
                            placeholder="Nhập giờ bắt đầu"
                            disabled={isPending}
                            {...register("startTime")}
                        />
                        {errors.startTime && (
                            <p className="text-xs text-destructive">
                                {errors.startTime.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="work-shift-endTime">Giờ kết thúc</Label>
                        <Input
                            id="work-shift-endTime"
                            placeholder="Nhập giờ kết thúc"
                            disabled={isPending}
                            {...register("endTime")}
                        />
                        {errors.endTime && (
                            <p className="text-xs text-destructive">
                                {errors.endTime.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="work-shift-breakMinutes">Break Minutes</Label>
                        <Input
                            id="work-shift-breakMinutes"
                            type="number"
                            disabled={isPending}
                            {...register("breakMinutes", { valueAsNumber: true })}
                        />
                        {errors.breakMinutes && (
                            <p className="text-xs text-destructive">
                                {errors.breakMinutes.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="work-shift-shiftAllowance">Shift Allowance</Label>
                        <Input
                            id="work-shift-shiftAllowance"
                            type="number"
                            disabled={isPending}
                            {...register("shiftAllowance", { valueAsNumber: true })}
                        />
                        {errors.shiftAllowance && (
                            <p className="text-xs text-destructive">
                                {errors.shiftAllowance.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="work-shift-description">Mô tả</Label>
                        <Input
                            id="work-shift-description"
                            placeholder="Nhập mô tả"
                            disabled={isPending}
                            {...register("description")}
                        />
                        {errors.description && (
                            <p className="text-xs text-destructive">
                                {errors.description.message}
                            </p>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="work-shift-active"
                            checked={isActive}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("active", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="work-shift-active">Đang hoạt động</Label>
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
