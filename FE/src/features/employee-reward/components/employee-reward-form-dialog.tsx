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

    const isPending = createMutation.isPending || updateMutation.isPending;
    const apiError = createMutation.error ?? updateMutation.error;

    async function onSubmit(values: EmployeeRewardFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });
                toast.success("Cập nhật khen thưởng thành công");
            } else {
                await createMutation.mutateAsync(values);
                toast.success("Thêm khen thưởng thành công");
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
                        {isEdit ? "Cập nhật khen thưởng" : "Thêm khen thưởng"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <div className="space-y-2">
                        <Label htmlFor="employee-reward-rewardDate">Reward Date</Label>
                        <Input
                            id="employee-reward-rewardDate"
                            type="date"
                            disabled={isPending}
                            {...register("rewardDate")}
                        />
                        {errors.rewardDate && (
                            <p className="text-xs text-destructive">
                                {errors.rewardDate.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="employee-reward-rewardType">Reward Type</Label>
                        <Input
                            id="employee-reward-rewardType"
                            placeholder="Nhập reward type"
                            disabled={isPending}
                            {...register("rewardType")}
                        />
                        {errors.rewardType && (
                            <p className="text-xs text-destructive">
                                {errors.rewardType.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="employee-reward-rewardAmount">Reward Amount</Label>
                        <Input
                            id="employee-reward-rewardAmount"
                            type="number"
                            disabled={isPending}
                            {...register("rewardAmount", { valueAsNumber: true })}
                        />
                        {errors.rewardAmount && (
                            <p className="text-xs text-destructive">
                                {errors.rewardAmount.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="employee-reward-description">Mô tả</Label>
                        <Input
                            id="employee-reward-description"
                            placeholder="Nhập mô tả"
                            disabled={isPending}
                            {...register("description")}
                        />
                        {errors.description && (
                            <p className="text-xs text-destructive">
                                {errors.description.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="employee-reward-status">Trạng thái</Label>
                        <Input
                            id="employee-reward-status"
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
                            id="employee-reward-active"
                            checked={isActive}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("active", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="employee-reward-active">Đang hoạt động</Label>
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
