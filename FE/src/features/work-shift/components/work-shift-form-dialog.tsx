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
    useCreateWorkShift,
    useUpdateWorkShift,
} from "../services/work-shift.mutations";

import {
    workShiftSchema,
    type WorkShiftFormValues,
} from "../services/work-shift.schema";

import type { WorkShift } from "../types";

interface WorkShiftFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: WorkShift | null;
}

export function WorkShiftFormDialog({
    open,
    onOpenChange,
    item,
}: WorkShiftFormDialogProps) {
    const isEdit = Boolean(item);

    const createMutation = useCreateWorkShift();
    const updateMutation = useUpdateWorkShift();

    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const form = useForm<WorkShiftFormValues>({
        resolver: zodResolver(workShiftSchema),
        defaultValues: {
            name: "",
            startTime: "",
            endTime: "",
            breakMinutes: 0,
            shiftAllowance: 0,
            description: "",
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
            name: item?.name ?? "",
            startTime: item?.startTime ?? "",
            endTime: item?.endTime ?? "",
            breakMinutes: item?.breakMinutes ?? 0,
            shiftAllowance: item?.shiftAllowance ?? 0,
            description: item?.description ?? "",
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending =
        createMutation.isPending || updateMutation.isPending;

    const apiError =
        createMutation.error ?? updateMutation.error;

    async function onSubmit(values: WorkShiftFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });

                toast.success(
                    "Cập nhật ca làm việc thành công"
                );
            } else {
                await createMutation.mutateAsync(values);

                toast.success(
                    "Thêm ca làm việc thành công"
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
                            ? "Cập nhật ca làm việc"
                            : "Thêm ca làm việc"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <FormInput
                        id="work-shift-name"
                        name="name"
                        label="Tên"
                        type="text"
                        placeholder="Nhập tên"
                        required={true}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="work-shift-startTime"
                        name="startTime"
                        label="Giờ bắt đầu"
                        type="text"
                        placeholder="Nhập giờ bắt đầu"
                        required={true}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="work-shift-endTime"
                        name="endTime"
                        label="Giờ kết thúc"
                        type="text"
                        placeholder="Nhập giờ kết thúc"
                        required={true}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                                id="work-shift-breakMinutes"
                                name="breakMinutes"
                                label="Break Minutes"
                                type="number"
                                required={false}
                                disabled={isPending}
                                register={register}
                                errors={errors}
                            />
                    <FormInput
                                id="work-shift-shiftAllowance"
                                name="shiftAllowance"
                                label="Shift Allowance"
                                isCurrency={true}
                                required={false}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                        id="work-shift-description"
                        name="description"
                        label="Mô tả"
                        type="text"
                        placeholder="Nhập mô tả"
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
