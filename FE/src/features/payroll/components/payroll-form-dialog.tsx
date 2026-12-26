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
    useCreatePayroll,
    useUpdatePayroll,
} from "../services/payroll.mutations";
import {
    payrollSchema,
    type PayrollFormValues,
} from "../services/payroll.schema";
import type { Payroll } from "../types";

interface PayrollFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: Payroll | null;
}

export function PayrollFormDialog({
    open,
    onOpenChange,
    item,
}: PayrollFormDialogProps) {
    const isEdit = Boolean(item);
    // TODO: Bổ sung chọn quan hệ cho: approvedBy

    const createMutation = useCreatePayroll();
    const updateMutation = useUpdatePayroll();
    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const form = useForm<PayrollFormValues>({
        resolver: zodResolver(payrollSchema),
        defaultValues: {
            payrollMonth: 0,
            payrollYear: 0,
            periodStart: "",
            periodEnd: "",
            totalGross: 0,
            totalDeduction: 0,
            totalNet: 0,
            status: "",
            approvedAt: "",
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
            payrollMonth: item?.payrollMonth ?? 0,
            payrollYear: item?.payrollYear ?? 0,
            periodStart: item?.periodStart ?? "",
            periodEnd: item?.periodEnd ?? "",
            totalGross: item?.totalGross ?? 0,
            totalDeduction: item?.totalDeduction ?? 0,
            totalNet: item?.totalNet ?? 0,
            status: item?.status ?? "",
            approvedAt: item?.approvedAt ?? "",
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending = createMutation.isPending || updateMutation.isPending;
    const apiError = createMutation.error ?? updateMutation.error;

    async function onSubmit(values: PayrollFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });
                toast.success("Cập nhật bảng lương thành công");
            } else {
                await createMutation.mutateAsync(values);
                toast.success("Thêm bảng lương thành công");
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
                        {isEdit ? "Cập nhật bảng lương" : "Thêm bảng lương"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <div className="space-y-2">
                        <Label htmlFor="payroll-payrollMonth">Payroll Month</Label>
                        <Input
                            id="payroll-payrollMonth"
                            type="number"
                            disabled={isPending}
                            {...register("payrollMonth", { valueAsNumber: true })}
                        />
                        {errors.payrollMonth && (
                            <p className="text-xs text-destructive">
                                {errors.payrollMonth.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="payroll-payrollYear">Payroll Year</Label>
                        <Input
                            id="payroll-payrollYear"
                            type="number"
                            disabled={isPending}
                            {...register("payrollYear", { valueAsNumber: true })}
                        />
                        {errors.payrollYear && (
                            <p className="text-xs text-destructive">
                                {errors.payrollYear.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="payroll-periodStart">Period Start</Label>
                        <Input
                            id="payroll-periodStart"
                            type="date"
                            disabled={isPending}
                            {...register("periodStart")}
                        />
                        {errors.periodStart && (
                            <p className="text-xs text-destructive">
                                {errors.periodStart.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="payroll-periodEnd">Period End</Label>
                        <Input
                            id="payroll-periodEnd"
                            type="date"
                            disabled={isPending}
                            {...register("periodEnd")}
                        />
                        {errors.periodEnd && (
                            <p className="text-xs text-destructive">
                                {errors.periodEnd.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="payroll-totalGross">Total Gross</Label>
                        <Input
                            id="payroll-totalGross"
                            type="number"
                            disabled={isPending}
                            {...register("totalGross", { valueAsNumber: true })}
                        />
                        {errors.totalGross && (
                            <p className="text-xs text-destructive">
                                {errors.totalGross.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="payroll-totalDeduction">Total Deduction</Label>
                        <Input
                            id="payroll-totalDeduction"
                            type="number"
                            disabled={isPending}
                            {...register("totalDeduction", { valueAsNumber: true })}
                        />
                        {errors.totalDeduction && (
                            <p className="text-xs text-destructive">
                                {errors.totalDeduction.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="payroll-totalNet">Total Net</Label>
                        <Input
                            id="payroll-totalNet"
                            type="number"
                            disabled={isPending}
                            {...register("totalNet", { valueAsNumber: true })}
                        />
                        {errors.totalNet && (
                            <p className="text-xs text-destructive">
                                {errors.totalNet.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="payroll-status">Trạng thái</Label>
                        <Input
                            id="payroll-status"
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
                    <div className="space-y-2">
                        <Label htmlFor="payroll-approvedAt">Approved At</Label>
                        <Input
                            id="payroll-approvedAt"
                            placeholder="Nhập approved at"
                            disabled={isPending}
                            {...register("approvedAt")}
                        />
                        {errors.approvedAt && (
                            <p className="text-xs text-destructive">
                                {errors.approvedAt.message}
                            </p>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="payroll-active"
                            checked={isActive}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("active", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="payroll-active">Đang hoạt động</Label>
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
