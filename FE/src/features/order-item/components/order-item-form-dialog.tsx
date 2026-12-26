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
    useCreateOrderItem,
    useUpdateOrderItem,
} from "../services/order-item.mutations";
import {
    orderItemSchema,
    type OrderItemFormValues,
} from "../services/order-item.schema";
import type { OrderItem } from "../types";

interface OrderItemFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: OrderItem | null;
}

export function OrderItemFormDialog({
    open,
    onOpenChange,
    item,
}: OrderItemFormDialogProps) {
    const isEdit = Boolean(item);
    // TODO: Bổ sung chọn quan hệ cho: order, product

    const createMutation = useCreateOrderItem();
    const updateMutation = useUpdateOrderItem();
    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const form = useForm<OrderItemFormValues>({
        resolver: zodResolver(orderItemSchema),
        defaultValues: {
            quantity: 0,
            unitPrice: 0,
            discountAmount: 0,
            lineTotal: 0,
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
            quantity: item?.quantity ?? 0,
            unitPrice: item?.unitPrice ?? 0,
            discountAmount: item?.discountAmount ?? 0,
            lineTotal: item?.lineTotal ?? 0,
            note: item?.note ?? "",
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending = createMutation.isPending || updateMutation.isPending;
    const apiError = createMutation.error ?? updateMutation.error;

    async function onSubmit(values: OrderItemFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });
                toast.success("Cập nhật chi tiết đơn hàng thành công");
            } else {
                await createMutation.mutateAsync(values);
                toast.success("Thêm chi tiết đơn hàng thành công");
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
                        {isEdit ? "Cập nhật chi tiết đơn hàng" : "Thêm chi tiết đơn hàng"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <div className="space-y-2">
                        <Label htmlFor="order-item-quantity">Số lượng</Label>
                        <Input
                            id="order-item-quantity"
                            type="number"
                            disabled={isPending}
                            {...register("quantity", { valueAsNumber: true })}
                        />
                        {errors.quantity && (
                            <p className="text-xs text-destructive">
                                {errors.quantity.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="order-item-unitPrice">Unit Price</Label>
                        <Input
                            id="order-item-unitPrice"
                            type="number"
                            disabled={isPending}
                            {...register("unitPrice", { valueAsNumber: true })}
                        />
                        {errors.unitPrice && (
                            <p className="text-xs text-destructive">
                                {errors.unitPrice.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="order-item-discountAmount">Discount Amount</Label>
                        <Input
                            id="order-item-discountAmount"
                            type="number"
                            disabled={isPending}
                            {...register("discountAmount", { valueAsNumber: true })}
                        />
                        {errors.discountAmount && (
                            <p className="text-xs text-destructive">
                                {errors.discountAmount.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="order-item-lineTotal">Line Total</Label>
                        <Input
                            id="order-item-lineTotal"
                            type="number"
                            disabled={isPending}
                            {...register("lineTotal", { valueAsNumber: true })}
                        />
                        {errors.lineTotal && (
                            <p className="text-xs text-destructive">
                                {errors.lineTotal.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="order-item-note">Ghi chú</Label>
                        <Input
                            id="order-item-note"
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
                            id="order-item-active"
                            checked={isActive}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("active", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="order-item-active">Đang hoạt động</Label>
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
