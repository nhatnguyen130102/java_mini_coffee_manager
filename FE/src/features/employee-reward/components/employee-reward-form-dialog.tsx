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
    useCreateEmployeeReward,
    useUpdateEmployeeReward,
} from "../services/employee-reward.mutations";

import {
    employeeRewardSchema,
    type EmployeeRewardFormValues,
} from "../services/employee-reward.schema";

import type { EmployeeReward } from "../types";

interface EmployeeRewardFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: EmployeeReward | null;
}

export function EmployeeRewardFormDialog({
    open,
    onOpenChange,
    item,
}: EmployeeRewardFormDialogProps) {
    const isEdit = Boolean(item);
    // TODO: Bổ sung chọn quan hệ cho: employee


    const createMutation = useCreateEmployeeReward();
    const updateMutation = useUpdateEmployeeReward();

    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const form = useForm<EmployeeRewardFormValues>({
        resolver: zodResolver(employeeRewardSchema),
        defaultValues: {
            rewardDate: "",
            rewardType: "",
            rewardAmount: 0,
            description: "",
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
            rewardDate: item?.rewardDate ?? "",
            rewardType: item?.rewardType ?? "",
            rewardAmount: item?.rewardAmount ?? 0,
            description: item?.description ?? "",
            status: item?.status ?? "",
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending =
        createMutation.isPending || updateMutation.isPending;

    const apiError =
        createMutation.error ?? updateMutation.error;

    async function onSubmit(values: EmployeeRewardFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });

                toast.success(
                    "Cập nhật khen thưởng thành công"
                );
            } else {
                await createMutation.mutateAsync(values);

                toast.success(
                    "Thêm khen thưởng thành công"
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
                            ? "Cập nhật khen thưởng"
                            : "Thêm khen thưởng"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <FormInput
                        id="employee-reward-rewardDate"
                        name="rewardDate"
                        label="Reward Date"
                        type="date"
                        required={true}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="employee-reward-rewardType"
                        name="rewardType"
                        label="Reward Type"
                        type="text"
                        placeholder="Nhập reward type"
                        required={true}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                                id="employee-reward-rewardAmount"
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
                        id="employee-reward-description"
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
                    <FormInput
                        id="employee-reward-status"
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
