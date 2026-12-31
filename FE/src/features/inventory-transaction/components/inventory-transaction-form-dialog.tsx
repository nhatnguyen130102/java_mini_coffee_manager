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

    const isPending =
        createMutation.isPending || updateMutation.isPending;

    const apiError =
        createMutation.error ?? updateMutation.error;

    async function onSubmit(values: InventoryTransactionFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });

                toast.success(
                    "Cập nhật giao dịch kho thành công"
                );
            } else {
                await createMutation.mutateAsync(values);

                toast.success(
                    "Thêm giao dịch kho thành công"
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
                            ? "Cập nhật giao dịch kho"
                            : "Thêm giao dịch kho"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <FormInput
                        id="inventory-transaction-transactionType"
                        name="transactionType"
                        label="Transaction Type"
                        type="text"
                        placeholder="Nhập transaction type"
                        required={true}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                                id="inventory-transaction-quantity"
                                name="quantity"
                                label="Số lượng"
                                isCurrency={true}
                                required={true}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                                id="inventory-transaction-unitCost"
                                name="unitCost"
                                label="Unit Cost"
                                isCurrency={true}
                                required={false}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                                id="inventory-transaction-balanceAfter"
                                name="balanceAfter"
                                label="Balance After"
                                isCurrency={true}
                                required={false}
                                disabled={isPending}
                                register={register}
                                control={control}
                                errors={errors}
                            />
                    <FormInput
                        id="inventory-transaction-referenceCode"
                        name="referenceCode"
                        label="Reference Code"
                        type="text"
                        placeholder="Nhập reference code"
                        required={false}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="inventory-transaction-transactionDate"
                        name="transactionDate"
                        label="Transaction Date"
                        type="text"
                        placeholder="Nhập transaction date"
                        required={true}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="inventory-transaction-note"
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
