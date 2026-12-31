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

    const isPending =
        createMutation.isPending || updateMutation.isPending;

    const apiError =
        createMutation.error ?? updateMutation.error;

    async function onSubmit(values: PaymentFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });

                toast.success(
                    "Cập nhật thanh toán thành công"
                );
            } else {
                await createMutation.mutateAsync(values);

                toast.success(
                    "Thêm thanh toán thành công"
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
                            ? "Cập nhật thanh toán"
                            : "Thêm thanh toán"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <FormInput
                        id="payment-paymentMethod"
                        name="paymentMethod"
                        label="Payment Method"
                        type="text"
                        placeholder="Nhập payment method"
                        required={true}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                                id="payment-amount"
                                name="amount"
                                label="Số tiền"
                                isCurrency={true}
                                required={true}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                        id="payment-paidAt"
                        name="paidAt"
                        label="Paid At"
                        type="text"
                        placeholder="Nhập paid at"
                        required={false}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="payment-transactionRef"
                        name="transactionRef"
                        label="Transaction Ref"
                        type="text"
                        placeholder="Nhập transaction ref"
                        required={false}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="payment-status"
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
