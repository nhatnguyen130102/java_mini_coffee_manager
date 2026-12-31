import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { toast } from "@/lib/toast";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { FormInput } from "@/components/shared/form-input";
import { FormSelect } from "@/components/shared/form-input-select";
import { FormCheckbox } from "@/components/shared/form-checkbox";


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

    const isPending =
        createMutation.isPending || updateMutation.isPending;

    const apiError =
        createMutation.error ?? updateMutation.error;

    async function onSubmit(values: PayrollDetailFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });

                toast.success(
                    "Cập nhật chi tiết bảng lương thành công"
                );
            } else {
                await createMutation.mutateAsync(values);

                toast.success(
                    "Thêm chi tiết bảng lương thành công"
                );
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
                        {isEdit
                            ? "Cập nhật chi tiết bảng lương"
                            : "Thêm chi tiết bảng lương"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <FormInput
                                id="payroll-detail-workDays"
                                name="workDays"
                                label="Work Days"
                                isCurrency={true}
                                required={false}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                                id="payroll-detail-overtimeHours"
                                name="overtimeHours"
                                label="Overtime Hours"
                                isCurrency={true}
                                required={false}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                                id="payroll-detail-baseSalary"
                                name="baseSalary"
                                label="Base Salary"
                                isCurrency={true}
                                required={true}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                                id="payroll-detail-allowance"
                                name="allowance"
                                label="Allowance"
                                isCurrency={true}
                                required={false}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                                id="payroll-detail-overtimePay"
                                name="overtimePay"
                                label="Overtime Pay"
                                isCurrency={true}
                                required={false}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                                id="payroll-detail-rewardAmount"
                                name="rewardAmount"
                                label="Reward Amount"
                                isCurrency={true}
                                required={false}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                                id="payroll-detail-violationDeduction"
                                name="violationDeduction"
                                label="Violation Deduction"
                                isCurrency={true}
                                required={false}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                                id="payroll-detail-insuranceDeduction"
                                name="insuranceDeduction"
                                label="Insurance Deduction"
                                isCurrency={true}
                                required={false}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                                id="payroll-detail-grossSalary"
                                name="grossSalary"
                                label="Gross Salary"
                                isCurrency={true}
                                required={true}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                                id="payroll-detail-netSalary"
                                name="netSalary"
                                label="Net Salary"
                                isCurrency={true}
                                required={true}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                        id="payroll-detail-note"
                        name="note"
                        label="Ghi chú"
                        type="text"
                        placeholder="Nhập ghi chú"
                        required={false}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormCheckbox
                        name="active"
                        label="Đang hoạt động"
                        checked={isActive}
                        disabled={isPending}
                        onCheckedChange={(checked) =>
                            setValue("active", checked === true, {
                                shouldValidate: true,
                                shouldDirty: true,
                            })
                        }
                    />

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

                        <Button
                            type="submit"
                            disabled={isPending}
                        >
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
