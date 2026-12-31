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
    useCreateEmployeeSchedule,
    useUpdateEmployeeSchedule,
} from "../services/employee-schedule.mutations";

import {
    employeeScheduleSchema,
    type EmployeeScheduleFormValues,
} from "../services/employee-schedule.schema";

import type { EmployeeSchedule } from "../types";

interface EmployeeScheduleFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: EmployeeSchedule | null;
}

export function EmployeeScheduleFormDialog({
    open,
    onOpenChange,
    item,
}: EmployeeScheduleFormDialogProps) {
    const isEdit = Boolean(item);
    // TODO: Bổ sung chọn quan hệ cho: employee, workShift


    const createMutation = useCreateEmployeeSchedule();
    const updateMutation = useUpdateEmployeeSchedule();

    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const form = useForm<EmployeeScheduleFormValues>({
        resolver: zodResolver(employeeScheduleSchema),
        defaultValues: {
            workDate: "",
            status: "",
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
            workDate: item?.workDate ?? "",
            status: item?.status ?? "",
            note: item?.note ?? "",
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending =
        createMutation.isPending || updateMutation.isPending;

    const apiError =
        createMutation.error ?? updateMutation.error;

    async function onSubmit(values: EmployeeScheduleFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });

                toast.success(
                    "Cập nhật lịch làm việc thành công"
                );
            } else {
                await createMutation.mutateAsync(values);

                toast.success(
                    "Thêm lịch làm việc thành công"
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
                            ? "Cập nhật lịch làm việc"
                            : "Thêm lịch làm việc"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <FormInput
                        id="employee-schedule-workDate"
                        name="workDate"
                        label="Work Date"
                        type="date"
                        required={true}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="employee-schedule-status"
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
                        id="employee-schedule-note"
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
