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

    const isPending =
        createMutation.isPending || updateMutation.isPending;

    const apiError =
        createMutation.error ?? updateMutation.error;

    async function onSubmit(values: PayrollFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });

                toast.success(
                    "Cập nhật bảng lương thành công"
                );
            } else {
                await createMutation.mutateAsync(values);

                toast.success(
                    "Thêm bảng lương thành công"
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
                            ? "Cập nhật bảng lương"
                            : "Thêm bảng lương"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <FormInput
                                id="payroll-payrollMonth"
                                name="payrollMonth"
                                label="Payroll Month"
                                type="number"
                                required={true}
                                disabled={isPending}
                                register={register}
                                errors={errors}
                            />
                    <FormInput
                                id="payroll-payrollYear"
                                name="payrollYear"
                                label="Payroll Year"
                                type="number"
                                required={true}
                                disabled={isPending}
                                register={register}
                                errors={errors}
                            />
                    <FormInput
                        id="payroll-periodStart"
                        name="periodStart"
                        label="Period Start"
                        type="date"
                        required={true}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="payroll-periodEnd"
                        name="periodEnd"
                        label="Period End"
                        type="date"
                        required={true}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                                id="payroll-totalGross"
                                name="totalGross"
                                label="Total Gross"
                                isCurrency={true}
                                required={false}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                                id="payroll-totalDeduction"
                                name="totalDeduction"
                                label="Total Deduction"
                                isCurrency={true}
                                required={false}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                                id="payroll-totalNet"
                                name="totalNet"
                                label="Total Net"
                                isCurrency={true}
                                required={false}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                        id="payroll-status"
                        name="status"
                        label="Trạng thái"
                        type="text"
                        placeholder="Nhập trạng thái"
                        required={true}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="payroll-approvedAt"
                        name="approvedAt"
                        label="Approved At"
                        type="text"
                        placeholder="Nhập approved at"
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
