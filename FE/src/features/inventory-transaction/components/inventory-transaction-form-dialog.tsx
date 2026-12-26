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
    useCreateInventoryTransaction,
    useUpdateInventoryTransaction,
} from "../services/inventory-transaction.mutations";
import {
    inventoryTransactionSchema,
    type InventoryTransactionFormValues,
} from "../services/inventory-transaction.schema";
import type { InventoryTransaction } from "../types";

interface InventoryTransactionFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: InventoryTransaction | null;
}

export function InventoryTransactionFormDialog({
    open,
    onOpenChange,
    item,
}: InventoryTransactionFormDialogProps) {
    const isEdit = Boolean(item);
    // TODO: Bổ sung chọn quan hệ cho: ingredient, supplier, performedBy

    const createMutation = useCreateInventoryTransaction();
    const updateMutation = useUpdateInventoryTransaction();
    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const form = useForm<InventoryTransactionFormValues>({
        resolver: zodResolver(inventoryTransactionSchema),
        defaultValues: {
            transactionType: "",
            quantity: 0,
            unitCost: 0,
            balanceAfter: 0,
            referenceCode: "",
            transactionDate: "",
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
            transactionType: item?.transactionType ?? "",
            quantity: item?.quantity ?? 0,
            unitCost: item?.unitCost ?? 0,
            balanceAfter: item?.balanceAfter ?? 0,
            referenceCode: item?.referenceCode ?? "",
            transactionDate: item?.transactionDate ?? "",
            note: item?.note ?? "",
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending = createMutation.isPending || updateMutation.isPending;
    const apiError = createMutation.error ?? updateMutation.error;

    async function onSubmit(values: InventoryTransactionFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });
                toast.success("Cập nhật giao dịch kho thành công");
            } else {
                await createMutation.mutateAsync(values);
                toast.success("Thêm giao dịch kho thành công");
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
                        {isEdit ? "Cập nhật giao dịch kho" : "Thêm giao dịch kho"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <div className="space-y-2">
                        <Label htmlFor="inventory-transaction-transactionType">Transaction Type</Label>
                        <Input
                            id="inventory-transaction-transactionType"
                            placeholder="Nhập transaction type"
                            disabled={isPending}
                            {...register("transactionType")}
                        />
                        {errors.transactionType && (
                            <p className="text-xs text-destructive">
                                {errors.transactionType.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="inventory-transaction-quantity">Số lượng</Label>
                        <Input
                            id="inventory-transaction-quantity"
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
                        <Label htmlFor="inventory-transaction-unitCost">Unit Cost</Label>
                        <Input
                            id="inventory-transaction-unitCost"
                            type="number"
                            disabled={isPending}
                            {...register("unitCost", { valueAsNumber: true })}
                        />
                        {errors.unitCost && (
                            <p className="text-xs text-destructive">
                                {errors.unitCost.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="inventory-transaction-balanceAfter">Balance After</Label>
                        <Input
                            id="inventory-transaction-balanceAfter"
                            type="number"
                            disabled={isPending}
                            {...register("balanceAfter", { valueAsNumber: true })}
                        />
                        {errors.balanceAfter && (
                            <p className="text-xs text-destructive">
                                {errors.balanceAfter.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="inventory-transaction-referenceCode">Reference Code</Label>
                        <Input
                            id="inventory-transaction-referenceCode"
                            placeholder="Nhập reference code"
                            disabled={isPending}
                            {...register("referenceCode")}
                        />
                        {errors.referenceCode && (
                            <p className="text-xs text-destructive">
                                {errors.referenceCode.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="inventory-transaction-transactionDate">Transaction Date</Label>
                        <Input
                            id="inventory-transaction-transactionDate"
                            placeholder="Nhập transaction date"
                            disabled={isPending}
                            {...register("transactionDate")}
                        />
                        {errors.transactionDate && (
                            <p className="text-xs text-destructive">
                                {errors.transactionDate.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="inventory-transaction-note">Ghi chú</Label>
                        <Input
                            id="inventory-transaction-note"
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
                            id="inventory-transaction-active"
                            checked={isActive}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("active", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="inventory-transaction-active">Đang hoạt động</Label>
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
