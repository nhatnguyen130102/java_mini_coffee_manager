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
    useCreateEmployeeViolation,
    useUpdateEmployeeViolation,
} from "../services/employee-violation.mutations";
import {
    employeeViolationSchema,
    type EmployeeViolationFormValues,
} from "../services/employee-violation.schema";
import type { EmployeeViolation } from "../types";

interface EmployeeViolationFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: EmployeeViolation | null;
}

export function EmployeeViolationFormDialog({
    open,
    onOpenChange,
    item,
}: EmployeeViolationFormDialogProps) {
    const isEdit = Boolean(item);
    // TODO: Bổ sung chọn quan hệ cho: employee

    const createMutation = useCreateEmployeeViolation();
    const updateMutation = useUpdateEmployeeViolation();
    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const form = useForm<EmployeeViolationFormValues>({
        resolver: zodResolver(employeeViolationSchema),
        defaultValues: {
            violationDate: "",
            violationType: "",
            penaltyAmount: 0,
            description: "",
            status: "",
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
            violationDate: item?.violationDate ?? "",
            violationType: item?.violationType ?? "",
            penaltyAmount: item?.penaltyAmount ?? 0,
            description: item?.description ?? "",
            status: item?.status ?? "",
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending = createMutation.isPending || updateMutation.isPending;
    const apiError = createMutation.error ?? updateMutation.error;

    async function onSubmit(values: EmployeeViolationFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });
                toast.success("Cập nhật vi phạm thành công");
            } else {
                await createMutation.mutateAsync(values);
                toast.success("Thêm vi phạm thành công");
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
                        {isEdit ? "Cập nhật vi phạm" : "Thêm vi phạm"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <div className="space-y-2">
                        <Label htmlFor="employee-violation-violationDate">Violation Date</Label>
                        <Input
                            id="employee-violation-violationDate"
                            type="date"
                            disabled={isPending}
                            {...register("violationDate")}
                        />
                        {errors.violationDate && (
                            <p className="text-xs text-destructive">
                                {errors.violationDate.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="employee-violation-violationType">Violation Type</Label>
                        <Input
                            id="employee-violation-violationType"
                            placeholder="Nhập violation type"
                            disabled={isPending}
                            {...register("violationType")}
                        />
                        {errors.violationType && (
                            <p className="text-xs text-destructive">
                                {errors.violationType.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="employee-violation-penaltyAmount">Penalty Amount</Label>
                        <Input
                            id="employee-violation-penaltyAmount"
                            type="number"
                            disabled={isPending}
                            {...register("penaltyAmount", { valueAsNumber: true })}
                        />
                        {errors.penaltyAmount && (
                            <p className="text-xs text-destructive">
                                {errors.penaltyAmount.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="employee-violation-description">Mô tả</Label>
                        <Input
                            id="employee-violation-description"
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
                    <div className="space-y-2">
                        <Label htmlFor="employee-violation-status">Trạng thái</Label>
                        <Input
                            id="employee-violation-status"
                            placeholder="Nhập trạng thái"
                            disabled={isPending}
                            {...register("status")}
                        />
                        {errors.status && (
                            <p className="text-xs text-destructive">
                                {errors.status.message}
                            </p>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="employee-violation-active"
                            checked={isActive}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("active", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="employee-violation-active">Đang hoạt động</Label>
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
