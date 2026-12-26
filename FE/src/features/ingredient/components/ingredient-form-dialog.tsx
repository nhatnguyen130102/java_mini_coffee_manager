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
    useCreateIngredient,
    useUpdateIngredient,
} from "../services/ingredient.mutations";
import {
    ingredientSchema,
    type IngredientFormValues,
} from "../services/ingredient.schema";
import type { Ingredient } from "../types";

interface IngredientFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: Ingredient | null;
}

export function IngredientFormDialog({
    open,
    onOpenChange,
    item,
}: IngredientFormDialogProps) {
    const isEdit = Boolean(item);
    // TODO: Bổ sung chọn quan hệ cho: supplier

    const createMutation = useCreateIngredient();
    const updateMutation = useUpdateIngredient();
    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const form = useForm<IngredientFormValues>({
        resolver: zodResolver(ingredientSchema),
        defaultValues: {
            name: "",
            unit: "",
            stockQuantity: 0,
            minStockLevel: 0,
            unitCost: 0,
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
            unit: item?.unit ?? "",
            stockQuantity: item?.stockQuantity ?? 0,
            minStockLevel: item?.minStockLevel ?? 0,
            unitCost: item?.unitCost ?? 0,
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending = createMutation.isPending || updateMutation.isPending;
    const apiError = createMutation.error ?? updateMutation.error;

    async function onSubmit(values: IngredientFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });
                toast.success("Cập nhật nguyên liệu thành công");
            } else {
                await createMutation.mutateAsync(values);
                toast.success("Thêm nguyên liệu thành công");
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
                        {isEdit ? "Cập nhật nguyên liệu" : "Thêm nguyên liệu"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <div className="space-y-2">
                        <Label htmlFor="ingredient-name">Tên</Label>
                        <Input
                            id="ingredient-name"
                            placeholder="Nhập tên"
                            disabled={isPending}
                            {...register("name")}
                        />
                        {errors.name && (
                            <p className="text-xs text-destructive">
                                {errors.name.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="ingredient-unit">Đơn vị</Label>
                        <Input
                            id="ingredient-unit"
                            placeholder="Nhập đơn vị"
                            disabled={isPending}
                            {...register("unit")}
                        />
                        {errors.unit && (
                            <p className="text-xs text-destructive">
                                {errors.unit.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="ingredient-stockQuantity">Stock Quantity</Label>
                        <Input
                            id="ingredient-stockQuantity"
                            type="number"
                            disabled={isPending}
                            {...register("stockQuantity", { valueAsNumber: true })}
                        />
                        {errors.stockQuantity && (
                            <p className="text-xs text-destructive">
                                {errors.stockQuantity.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="ingredient-minStockLevel">Min Stock Level</Label>
                        <Input
                            id="ingredient-minStockLevel"
                            type="number"
                            disabled={isPending}
                            {...register("minStockLevel", { valueAsNumber: true })}
                        />
                        {errors.minStockLevel && (
                            <p className="text-xs text-destructive">
                                {errors.minStockLevel.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="ingredient-unitCost">Unit Cost</Label>
                        <Input
                            id="ingredient-unitCost"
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
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="ingredient-active"
                            checked={isActive}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("active", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="ingredient-active">Đang hoạt động</Label>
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
