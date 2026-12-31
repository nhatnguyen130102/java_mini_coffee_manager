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
    useCreateOrder,
    useUpdateOrder,
} from "../services/order.mutations";

import {
    orderSchema,
    type OrderFormValues,
} from "../services/order.schema";

import type { Order } from "../types";

interface OrderFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: Order | null;
}

export function OrderFormDialog({
    open,
    onOpenChange,
    item,
}: OrderFormDialogProps) {
    const isEdit = Boolean(item);
    // TODO: Bổ sung chọn quan hệ cho: cashier


    const createMutation = useCreateOrder();
    const updateMutation = useUpdateOrder();

    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const form = useForm<OrderFormValues>({
        resolver: zodResolver(orderSchema),
        defaultValues: {
            orderTime: "",
            tableNumber: "",
            orderType: "",
            subtotal: 0,
            discountAmount: 0,
            taxAmount: 0,
            totalAmount: 0,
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
            orderTime: item?.orderTime ?? "",
            tableNumber: item?.tableNumber ?? "",
            orderType: item?.orderType ?? "",
            subtotal: item?.subtotal ?? 0,
            discountAmount: item?.discountAmount ?? 0,
            taxAmount: item?.taxAmount ?? 0,
            totalAmount: item?.totalAmount ?? 0,
            status: item?.status ?? "",
            note: item?.note ?? "",
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending =
        createMutation.isPending || updateMutation.isPending;

    const apiError =
        createMutation.error ?? updateMutation.error;

    async function onSubmit(values: OrderFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });

                toast.success(
                    "Cập nhật đơn hàng thành công"
                );
            } else {
                await createMutation.mutateAsync(values);

                toast.success(
                    "Thêm đơn hàng thành công"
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
                            ? "Cập nhật đơn hàng"
                            : "Thêm đơn hàng"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <FormInput
                        id="order-orderTime"
                        name="orderTime"
                        label="Order Time"
                        type="text"
                        placeholder="Nhập order time"
                        required={true}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="order-tableNumber"
                        name="tableNumber"
                        label="Table Number"
                        type="text"
                        placeholder="Nhập table number"
                        required={false}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="order-orderType"
                        name="orderType"
                        label="Order Type"
                        type="text"
                        placeholder="Nhập order type"
                        required={false}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                                id="order-subtotal"
                                name="subtotal"
                                label="Subtotal"
                                isCurrency={true}
                                required={true}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                                id="order-discountAmount"
                                name="discountAmount"
                                label="Discount Amount"
                                isCurrency={true}
                                required={false}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                                id="order-taxAmount"
                                name="taxAmount"
                                label="Tax Amount"
                                isCurrency={true}
                                required={false}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                                id="order-totalAmount"
                                name="totalAmount"
                                label="Tổng tiền"
                                isCurrency={true}
                                required={true}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                        id="order-status"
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
                        id="order-note"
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
