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

    const isPending = createMutation.isPending || updateMutation.isPending;
    const apiError = createMutation.error ?? updateMutation.error;

    async function onSubmit(values: AttendanceRecordFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });
                toast.success("Cập nhật chấm công thành công");
            } else {
                await createMutation.mutateAsync(values);
                toast.success("Thêm chấm công thành công");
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
                        {isEdit ? "Cập nhật chấm công" : "Thêm chấm công"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <div className="space-y-2">
                        <Label htmlFor="attendance-record-workDate">Work Date</Label>
                        <Input
                            id="attendance-record-workDate"
                            type="date"
                            disabled={isPending}
                            {...register("workDate")}
                        />
                        {errors.workDate && (
                            <p className="text-xs text-destructive">
                                {errors.workDate.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="attendance-record-checkInTime">Check In Time</Label>
                        <Input
                            id="attendance-record-checkInTime"
                            placeholder="Nhập check in time"
                            disabled={isPending}
                            {...register("checkInTime")}
                        />
                        {errors.checkInTime && (
                            <p className="text-xs text-destructive">
                                {errors.checkInTime.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="attendance-record-checkOutTime">Check Out Time</Label>
                        <Input
                            id="attendance-record-checkOutTime"
                            placeholder="Nhập check out time"
                            disabled={isPending}
                            {...register("checkOutTime")}
                        />
                        {errors.checkOutTime && (
                            <p className="text-xs text-destructive">
                                {errors.checkOutTime.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="attendance-record-lateMinutes">Late Minutes</Label>
                        <Input
                            id="attendance-record-lateMinutes"
                            type="number"
                            disabled={isPending}
                            {...register("lateMinutes", { valueAsNumber: true })}
                        />
                        {errors.lateMinutes && (
                            <p className="text-xs text-destructive">
                                {errors.lateMinutes.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="attendance-record-earlyLeaveMinutes">Early Leave Minutes</Label>
                        <Input
                            id="attendance-record-earlyLeaveMinutes"
                            type="number"
                            disabled={isPending}
                            {...register("earlyLeaveMinutes", { valueAsNumber: true })}
                        />
                        {errors.earlyLeaveMinutes && (
                            <p className="text-xs text-destructive">
                                {errors.earlyLeaveMinutes.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="attendance-record-overtimeHours">Overtime Hours</Label>
                        <Input
                            id="attendance-record-overtimeHours"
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
                        <Label htmlFor="attendance-record-status">Trạng thái</Label>
                        <Input
                            id="attendance-record-status"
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
                        <Label htmlFor="attendance-record-note">Ghi chú</Label>
                        <Input
                            id="attendance-record-note"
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
                            id="attendance-record-active"
                            checked={isActive}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("active", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="attendance-record-active">Đang hoạt động</Label>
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
