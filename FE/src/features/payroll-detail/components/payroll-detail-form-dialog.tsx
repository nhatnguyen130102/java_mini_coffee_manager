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
    useCreatePayrollDetail,
    useUpdatePayrollDetail,
} from "../services/payroll-detail.mutations";
import {
    payrollDetailSchema,
    type PayrollDetailFormValues,
} from "../services/payroll-detail.schema";
import type { PayrollDetail } from "../types";

interface PayrollDetailFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: PayrollDetail | null;
}

export function PayrollDetailFormDialog({
    open,
    onOpenChange,
    item,
}: PayrollDetailFormDialogProps) {
    const isEdit = Boolean(item);
    // TODO: Bổ sung chọn quan hệ cho: payroll, employee

    const createMutation = useCreatePayrollDetail();
    const updateMutation = useUpdatePayrollDetail();
    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const form = useForm<PayrollDetailFormValues>({
        resolver: zodResolver(payrollDetailSchema),
        defaultValues: {
            workDays: 0,
            overtimeHours: 0,
            baseSalary: 0,
            allowance: 0,
            overtimePay: 0,
            rewardAmount: 0,
            violationDeduction: 0,
            insuranceDeduction: 0,
            grossSalary: 0,
            netSalary: 0,
            note: "",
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
            workDays: item?.workDays ?? 0,
            overtimeHours: item?.overtimeHours ?? 0,
            baseSalary: item?.baseSalary ?? 0,
            allowance: item?.allowance ?? 0,
            overtimePay: item?.overtimePay ?? 0,
            rewardAmount: item?.rewardAmount ?? 0,
            violationDeduction: item?.violationDeduction ?? 0,
            insuranceDeduction: item?.insuranceDeduction ?? 0,
            grossSalary: item?.grossSalary ?? 0,
            netSalary: item?.netSalary ?? 0,
            note: item?.note ?? "",
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending = createMutation.isPending || updateMutation.isPending;
    const apiError = createMutation.error ?? updateMutation.error;

    async function onSubmit(values: PayrollDetailFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });
                toast.success("Cập nhật chi tiết bảng lương thành công");
            } else {
                await createMutation.mutateAsync(values);
                toast.success("Thêm chi tiết bảng lương thành công");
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
                        {isEdit ? "Cập nhật chi tiết bảng lương" : "Thêm chi tiết bảng lương"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <div className="space-y-2">
                        <Label htmlFor="payroll-detail-workDays">Work Days</Label>
                        <Input
                            id="payroll-detail-workDays"
                            type="number"
                            disabled={isPending}
                            {...register("workDays", { valueAsNumber: true })}
                        />
                        {errors.workDays && (
                            <p className="text-xs text-destructive">
                                {errors.workDays.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="payroll-detail-overtimeHours">Overtime Hours</Label>
                        <Input
                            id="payroll-detail-overtimeHours"
                            type="number"
                            disabled={isPending}
                            {...register("overtimeHours", { valueAsNumber: true })}
                        />
                        {errors.overtimeHours && (
                            <p className="text-xs text-destructive">
                                {errors.overtimeHours.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="payroll-detail-baseSalary">Base Salary</Label>
                        <Input
                            id="payroll-detail-baseSalary"
                            type="number"
                            disabled={isPending}
                            {...register("baseSalary", { valueAsNumber: true })}
                        />
                        {errors.baseSalary && (
                            <p className="text-xs text-destructive">
                                {errors.baseSalary.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="payroll-detail-allowance">Allowance</Label>
                        <Input
                            id="payroll-detail-allowance"
                            type="number"
                            disabled={isPending}
                            {...register("allowance", { valueAsNumber: true })}
                        />
                        {errors.allowance && (
                            <p className="text-xs text-destructive">
                                {errors.allowance.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="payroll-detail-overtimePay">Overtime Pay</Label>
                        <Input
                            id="payroll-detail-overtimePay"
                            type="number"
                            disabled={isPending}
                            {...register("overtimePay", { valueAsNumber: true })}
                        />
                        {errors.overtimePay && (
                            <p className="text-xs text-destructive">
                                {errors.overtimePay.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="payroll-detail-rewardAmount">Reward Amount</Label>
                        <Input
                            id="payroll-detail-rewardAmount"
                            type="number"
                            disabled={isPending}
                            {...register("rewardAmount", { valueAsNumber: true })}
                        />
                        {errors.rewardAmount && (
                            <p className="text-xs text-destructive">
                                {errors.rewardAmount.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="payroll-detail-violationDeduction">Violation Deduction</Label>
                        <Input
                            id="payroll-detail-violationDeduction"
                            type="number"
                            disabled={isPending}
                            {...register("violationDeduction", { valueAsNumber: true })}
                        />
                        {errors.violationDeduction && (
                            <p className="text-xs text-destructive">
                                {errors.violationDeduction.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="payroll-detail-insuranceDeduction">Insurance Deduction</Label>
                        <Input
                            id="payroll-detail-insuranceDeduction"
                            type="number"
                            disabled={isPending}
                            {...register("insuranceDeduction", { valueAsNumber: true })}
                        />
                        {errors.insuranceDeduction && (
                            <p className="text-xs text-destructive">
                                {errors.insuranceDeduction.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="payroll-detail-grossSalary">Gross Salary</Label>
                        <Input
                            id="payroll-detail-grossSalary"
                            type="number"
                            disabled={isPending}
                            {...register("grossSalary", { valueAsNumber: true })}
                        />
                        {errors.grossSalary && (
                            <p className="text-xs text-destructive">
                                {errors.grossSalary.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="payroll-detail-netSalary">Net Salary</Label>
                        <Input
                            id="payroll-detail-netSalary"
                            type="number"
                            disabled={isPending}
                            {...register("netSalary", { valueAsNumber: true })}
                        />
                        {errors.netSalary && (
                            <p className="text-xs text-destructive">
                                {errors.netSalary.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="payroll-detail-note">Ghi chú</Label>
                        <Input
                            id="payroll-detail-note"
                            placeholder="Nhập ghi chú"
                            disabled={isPending}
                            {...register("note")}
                        />
                        {errors.note && (
                            <p className="text-xs text-destructive">
                                {errors.note.message}
                            </p>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="payroll-detail-active"
                            checked={isActive}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("active", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="payroll-detail-active">Đang hoạt động</Label>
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
