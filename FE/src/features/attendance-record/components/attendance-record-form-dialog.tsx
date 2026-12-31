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
    useCreateAttendanceRecord,
    useUpdateAttendanceRecord,
} from "../services/attendance-record.mutations";

import {
    attendanceRecordSchema,
    type AttendanceRecordFormValues,
} from "../services/attendance-record.schema";

import type { AttendanceRecord } from "../types";

interface AttendanceRecordFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: AttendanceRecord | null;
}

export function AttendanceRecordFormDialog({
    open,
    onOpenChange,
    item,
}: AttendanceRecordFormDialogProps) {
    const isEdit = Boolean(item);
    // TODO: Bổ sung chọn quan hệ cho: employee, schedule


    const createMutation = useCreateAttendanceRecord();
    const updateMutation = useUpdateAttendanceRecord();

    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const form = useForm<AttendanceRecordFormValues>({
        resolver: zodResolver(attendanceRecordSchema),
        defaultValues: {
            workDate: "",
            checkInTime: "",
            checkOutTime: "",
            lateMinutes: 0,
            earlyLeaveMinutes: 0,
            overtimeHours: 0,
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
            checkInTime: item?.checkInTime ?? "",
            checkOutTime: item?.checkOutTime ?? "",
            lateMinutes: item?.lateMinutes ?? 0,
            earlyLeaveMinutes: item?.earlyLeaveMinutes ?? 0,
            overtimeHours: item?.overtimeHours ?? 0,
            status: item?.status ?? "",
            note: item?.note ?? "",
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending =
        createMutation.isPending || updateMutation.isPending;

    const apiError =
        createMutation.error ?? updateMutation.error;

    async function onSubmit(values: AttendanceRecordFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });

                toast.success(
                    "Cập nhật chấm công thành công"
                );
            } else {
                await createMutation.mutateAsync(values);

                toast.success(
                    "Thêm chấm công thành công"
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
                            ? "Cập nhật chấm công"
                            : "Thêm chấm công"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <FormInput
                        id="attendance-record-workDate"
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
                        id="attendance-record-checkInTime"
                        name="checkInTime"
                        label="Check In Time"
                        type="text"
                        placeholder="Nhập check in time"
                        required={false}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="attendance-record-checkOutTime"
                        name="checkOutTime"
                        label="Check Out Time"
                        type="text"
                        placeholder="Nhập check out time"
                        required={false}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                                id="attendance-record-lateMinutes"
                                name="lateMinutes"
                                label="Late Minutes"
                                type="number"
                                required={false}
                                disabled={isPending}
                                register={register}
                                errors={errors}
                            />
                    <FormInput
                                id="attendance-record-earlyLeaveMinutes"
                                name="earlyLeaveMinutes"
                                label="Early Leave Minutes"
                                type="number"
                                required={false}
                                disabled={isPending}
                                register={register}
                                errors={errors}
                            />
                    <FormInput
                                id="attendance-record-overtimeHours"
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
                        id="attendance-record-status"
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
                        id="attendance-record-note"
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
