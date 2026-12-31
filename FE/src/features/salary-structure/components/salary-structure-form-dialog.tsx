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
    useCreateSalaryStructure,
    useUpdateSalaryStructure,
} from "../services/salary-structure.mutations";

import {
    salaryStructureSchema,
    type SalaryStructureFormValues,
} from "../services/salary-structure.schema";

import type { SalaryStructure } from "../types";

interface SalaryStructureFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: SalaryStructure | null;
}

export function SalaryStructureFormDialog({
    open,
    onOpenChange,
    item,
}: SalaryStructureFormDialogProps) {
    const isEdit = Boolean(item);
    // TODO: Bổ sung chọn quan hệ cho: employee


    const createMutation = useCreateSalaryStructure();
    const updateMutation = useUpdateSalaryStructure();

    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const form = useForm<SalaryStructureFormValues>({
        resolver: zodResolver(salaryStructureSchema),
        defaultValues: {
            baseSalary: 0,
            hourlyRate: 0,
            overtimeRate: 0,
            allowance: 0,
            insuranceDeduction: 0,
            effectiveFrom: "",
            effectiveTo: "",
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
            baseSalary: item?.baseSalary ?? 0,
            hourlyRate: item?.hourlyRate ?? 0,
            overtimeRate: item?.overtimeRate ?? 0,
            allowance: item?.allowance ?? 0,
            insuranceDeduction: item?.insuranceDeduction ?? 0,
            effectiveFrom: item?.effectiveFrom ?? "",
            effectiveTo: item?.effectiveTo ?? "",
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending =
        createMutation.isPending || updateMutation.isPending;

    const apiError =
        createMutation.error ?? updateMutation.error;

    async function onSubmit(values: SalaryStructureFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });

                toast.success(
                    "Cập nhật cơ cấu lương thành công"
                );
            } else {
                await createMutation.mutateAsync(values);

                toast.success(
                    "Thêm cơ cấu lương thành công"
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
                            ? "Cập nhật cơ cấu lương"
                            : "Thêm cơ cấu lương"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <FormInput
                                id="salary-structure-baseSalary"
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
                                id="salary-structure-hourlyRate"
                                name="hourlyRate"
                                label="Hourly Rate"
                                isCurrency={true}
                                required={false}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                                id="salary-structure-overtimeRate"
                                name="overtimeRate"
                                label="Overtime Rate"
                                isCurrency={true}
                                required={false}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                                id="salary-structure-allowance"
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
                                id="salary-structure-insuranceDeduction"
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
                        id="salary-structure-effectiveFrom"
                        name="effectiveFrom"
                        label="Effective From"
                        type="date"
                        required={true}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="salary-structure-effectiveTo"
                        name="effectiveTo"
                        label="Effective To"
                        type="date"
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
