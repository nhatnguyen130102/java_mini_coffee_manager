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
    useCreateEmployee,
    useUpdateEmployee,
} from "../services/employee.mutations";
import {
    employeeSchema,
    type EmployeeFormValues,
} from "../services/employee.schema";
import type { Employee } from "../types";

interface EmployeeFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: Employee | null;
}

export function EmployeeFormDialog({
    open,
    onOpenChange,
    item,
}: EmployeeFormDialogProps) {
    const isEdit = Boolean(item);
    // TODO: Bổ sung chọn quan hệ cho: user, position

    const createMutation = useCreateEmployee();
    const updateMutation = useUpdateEmployee();
    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const form = useForm<EmployeeFormValues>({
        resolver: zodResolver(employeeSchema),
        defaultValues: {
            fullName: "",
            phoneNumber: "",
            hireDate: "",
            terminationDate: "",
            salaryType: "",
            baseSalary: 0,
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
            fullName: item?.fullName ?? "",
            phoneNumber: item?.phoneNumber ?? "",
            hireDate: item?.hireDate ?? "",
            terminationDate: item?.terminationDate ?? "",
            salaryType: item?.salaryType ?? "",
            baseSalary: item?.baseSalary ?? 0,
            status: item?.status ?? "",
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending = createMutation.isPending || updateMutation.isPending;
    const apiError = createMutation.error ?? updateMutation.error;

    async function onSubmit(values: EmployeeFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });
                toast.success("Cập nhật nhân viên thành công");
            } else {
                await createMutation.mutateAsync(values);
                toast.success("Thêm nhân viên thành công");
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
                        {isEdit ? "Cập nhật nhân viên" : "Thêm nhân viên"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <div className="space-y-2">
                        <Label htmlFor="employee-fullName">Họ tên</Label>
                        <Input
                            id="employee-fullName"
                            placeholder="Nhập họ tên"
                            disabled={isPending}
                            {...register("fullName")}
                        />
                        {errors.fullName && (
                            <p className="text-xs text-destructive">
                                {errors.fullName.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="employee-phoneNumber">Số điện thoại</Label>
                        <Input
                            id="employee-phoneNumber"
                            placeholder="Nhập số điện thoại"
                            disabled={isPending}
                            {...register("phoneNumber")}
                        />
                        {errors.phoneNumber && (
                            <p className="text-xs text-destructive">
                                {errors.phoneNumber.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="employee-hireDate">Ngày vào làm</Label>
                        <Input
                            id="employee-hireDate"
                            type="date"
                            disabled={isPending}
                            {...register("hireDate")}
                        />
                        {errors.hireDate && (
                            <p className="text-xs text-destructive">
                                {errors.hireDate.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="employee-terminationDate">Termination Date</Label>
                        <Input
                            id="employee-terminationDate"
                            type="date"
                            disabled={isPending}
                            {...register("terminationDate")}
                        />
                        {errors.terminationDate && (
                            <p className="text-xs text-destructive">
                                {errors.terminationDate.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="employee-salaryType">Salary Type</Label>
                        <Input
                            id="employee-salaryType"
                            placeholder="Nhập salary type"
                            disabled={isPending}
                            {...register("salaryType")}
                        />
                        {errors.salaryType && (
                            <p className="text-xs text-destructive">
                                {errors.salaryType.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="employee-baseSalary">Base Salary</Label>
                        <Input
                            id="employee-baseSalary"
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
                        <Label htmlFor="employee-status">Trạng thái</Label>
                        <Input
                            id="employee-status"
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
                            id="employee-active"
                            checked={isActive}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("active", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="employee-active">Đang hoạt động</Label>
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
