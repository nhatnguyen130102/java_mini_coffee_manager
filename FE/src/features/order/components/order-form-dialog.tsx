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

    const isPending = createMutation.isPending || updateMutation.isPending;
    const apiError = createMutation.error ?? updateMutation.error;

    async function onSubmit(values: OrderFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });
                toast.success("Cập nhật đơn hàng thành công");
            } else {
                await createMutation.mutateAsync(values);
                toast.success("Thêm đơn hàng thành công");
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
                        {isEdit ? "Cập nhật đơn hàng" : "Thêm đơn hàng"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <div className="space-y-2">
                        <Label htmlFor="order-orderTime">Order Time</Label>
                        <Input
                            id="order-orderTime"
                            placeholder="Nhập order time"
                            disabled={isPending}
                            {...register("orderTime")}
                        />
                        {errors.orderTime && (
                            <p className="text-xs text-destructive">
                                {errors.orderTime.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="order-tableNumber">Table Number</Label>
                        <Input
                            id="order-tableNumber"
                            placeholder="Nhập table number"
                            disabled={isPending}
                            {...register("tableNumber")}
                        />
                        {errors.tableNumber && (
                            <p className="text-xs text-destructive">
                                {errors.tableNumber.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="order-orderType">Order Type</Label>
                        <Input
                            id="order-orderType"
                            placeholder="Nhập order type"
                            disabled={isPending}
                            {...register("orderType")}
                        />
                        {errors.orderType && (
                            <p className="text-xs text-destructive">
                                {errors.orderType.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="order-subtotal">Subtotal</Label>
                        <Input
                            id="order-subtotal"
                            type="number"
                            disabled={isPending}
                            {...register("subtotal", { valueAsNumber: true })}
                        />
                        {errors.subtotal && (
                            <p className="text-xs text-destructive">
                                {errors.subtotal.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="order-discountAmount">Discount Amount</Label>
                        <Input
                            id="order-discountAmount"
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
                        <Label htmlFor="order-taxAmount">Tax Amount</Label>
                        <Input
                            id="order-taxAmount"
                            type="number"
                            disabled={isPending}
                            {...register("taxAmount", { valueAsNumber: true })}
                        />
                        {errors.taxAmount && (
                            <p className="text-xs text-destructive">
                                {errors.taxAmount.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="order-totalAmount">Tổng tiền</Label>
                        <Input
                            id="order-totalAmount"
                            type="number"
                            disabled={isPending}
                            {...register("totalAmount", { valueAsNumber: true })}
                        />
                        {errors.totalAmount && (
                            <p className="text-xs text-destructive">
                                {errors.totalAmount.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="order-status">Trạng thái</Label>
                        <Input
                            id="order-status"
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
                        <Label htmlFor="order-note">Ghi chú</Label>
                        <Input
                            id="order-note"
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
                            id="order-active"
                            checked={isActive}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("active", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="order-active">Đang hoạt động</Label>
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
