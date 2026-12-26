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
    useCreatePayment,
    useUpdatePayment,
} from "../services/payment.mutations";
import {
    paymentSchema,
    type PaymentFormValues,
} from "../services/payment.schema";
import type { Payment } from "../types";

interface PaymentFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: Payment | null;
}

export function PaymentFormDialog({
    open,
    onOpenChange,
    item,
}: PaymentFormDialogProps) {
    const isEdit = Boolean(item);
    // TODO: Bổ sung chọn quan hệ cho: order

    const createMutation = useCreatePayment();
    const updateMutation = useUpdatePayment();
    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const form = useForm<PaymentFormValues>({
        resolver: zodResolver(paymentSchema),
        defaultValues: {
            paymentMethod: "",
            amount: 0,
            paidAt: "",
            transactionRef: "",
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
            paymentMethod: item?.paymentMethod ?? "",
            amount: item?.amount ?? 0,
            paidAt: item?.paidAt ?? "",
            transactionRef: item?.transactionRef ?? "",
            status: item?.status ?? "",
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending = createMutation.isPending || updateMutation.isPending;
    const apiError = createMutation.error ?? updateMutation.error;

    async function onSubmit(values: PaymentFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });
                toast.success("Cập nhật thanh toán thành công");
            } else {
                await createMutation.mutateAsync(values);
                toast.success("Thêm thanh toán thành công");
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
                        {isEdit ? "Cập nhật thanh toán" : "Thêm thanh toán"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <div className="space-y-2">
                        <Label htmlFor="payment-paymentMethod">Payment Method</Label>
                        <Input
                            id="payment-paymentMethod"
                            placeholder="Nhập payment method"
                            disabled={isPending}
                            {...register("paymentMethod")}
                        />
                        {errors.paymentMethod && (
                            <p className="text-xs text-destructive">
                                {errors.paymentMethod.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="payment-amount">Số tiền</Label>
                        <Input
                            id="payment-amount"
                            type="number"
                            disabled={isPending}
                            {...register("amount", { valueAsNumber: true })}
                        />
                        {errors.amount && (
                            <p className="text-xs text-destructive">
                                {errors.amount.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="payment-paidAt">Paid At</Label>
                        <Input
                            id="payment-paidAt"
                            placeholder="Nhập paid at"
                            disabled={isPending}
                            {...register("paidAt")}
                        />
                        {errors.paidAt && (
                            <p className="text-xs text-destructive">
                                {errors.paidAt.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="payment-transactionRef">Transaction Ref</Label>
                        <Input
                            id="payment-transactionRef"
                            placeholder="Nhập transaction ref"
                            disabled={isPending}
                            {...register("transactionRef")}
                        />
                        {errors.transactionRef && (
                            <p className="text-xs text-destructive">
                                {errors.transactionRef.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="payment-status">Trạng thái</Label>
                        <Input
                            id="payment-status"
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
                            id="payment-active"
                            checked={isActive}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("active", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="payment-active">Đang hoạt động</Label>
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
