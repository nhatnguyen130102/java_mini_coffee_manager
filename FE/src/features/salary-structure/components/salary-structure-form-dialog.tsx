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

    const isPending = createMutation.isPending || updateMutation.isPending;
    const apiError = createMutation.error ?? updateMutation.error;

    async function onSubmit(values: SalaryStructureFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });
                toast.success("Cập nhật cơ cấu lương thành công");
            } else {
                await createMutation.mutateAsync(values);
                toast.success("Thêm cơ cấu lương thành công");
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
                        {isEdit ? "Cập nhật cơ cấu lương" : "Thêm cơ cấu lương"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <div className="space-y-2">
                        <Label htmlFor="salary-structure-baseSalary">Base Salary</Label>
                        <Input
                            id="salary-structure-baseSalary"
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
                        <Label htmlFor="salary-structure-hourlyRate">Hourly Rate</Label>
                        <Input
                            id="salary-structure-hourlyRate"
                            type="number"
                            disabled={isPending}
                            {...register("hourlyRate", { valueAsNumber: true })}
                        />
                        {errors.hourlyRate && (
                            <p className="text-xs text-destructive">
                                {errors.hourlyRate.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="salary-structure-overtimeRate">Overtime Rate</Label>
                        <Input
                            id="salary-structure-overtimeRate"
                            type="number"
                            disabled={isPending}
                            {...register("overtimeRate", { valueAsNumber: true })}
                        />
                        {errors.overtimeRate && (
                            <p className="text-xs text-destructive">
                                {errors.overtimeRate.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="salary-structure-allowance">Allowance</Label>
                        <Input
                            id="salary-structure-allowance"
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
                        <Label htmlFor="salary-structure-insuranceDeduction">Insurance Deduction</Label>
                        <Input
                            id="salary-structure-insuranceDeduction"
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
                        <Label htmlFor="salary-structure-effectiveFrom">Effective From</Label>
                        <Input
                            id="salary-structure-effectiveFrom"
                            type="date"
                            disabled={isPending}
                            {...register("effectiveFrom")}
                        />
                        {errors.effectiveFrom && (
                            <p className="text-xs text-destructive">
                                {errors.effectiveFrom.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="salary-structure-effectiveTo">Effective To</Label>
                        <Input
                            id="salary-structure-effectiveTo"
                            type="date"
                            disabled={isPending}
                            {...register("effectiveTo")}
                        />
                        {errors.effectiveTo && (
                            <p className="text-xs text-destructive">
                                {errors.effectiveTo.message}
                            </p>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="salary-structure-active"
                            checked={isActive}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("active", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="salary-structure-active">Đang hoạt động</Label>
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
