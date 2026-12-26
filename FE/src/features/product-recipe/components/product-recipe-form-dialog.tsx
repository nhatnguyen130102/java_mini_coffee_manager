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
    useCreateProductRecipe,
    useUpdateProductRecipe,
} from "../services/product-recipe.mutations";
import {
    productRecipeSchema,
    type ProductRecipeFormValues,
} from "../services/product-recipe.schema";
import type { ProductRecipe } from "../types";

interface ProductRecipeFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: ProductRecipe | null;
}

export function ProductRecipeFormDialog({
    open,
    onOpenChange,
    item,
}: ProductRecipeFormDialogProps) {
    const isEdit = Boolean(item);
    // TODO: Bổ sung chọn quan hệ cho: product, ingredient

    const createMutation = useCreateProductRecipe();
    const updateMutation = useUpdateProductRecipe();
    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const form = useForm<ProductRecipeFormValues>({
        resolver: zodResolver(productRecipeSchema),
        defaultValues: {
            quantityRequired: 0,
            unit: "",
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
            quantityRequired: item?.quantityRequired ?? 0,
            unit: item?.unit ?? "",
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending = createMutation.isPending || updateMutation.isPending;
    const apiError = createMutation.error ?? updateMutation.error;

    async function onSubmit(values: ProductRecipeFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });
                toast.success("Cập nhật công thức pha chế thành công");
            } else {
                await createMutation.mutateAsync(values);
                toast.success("Thêm công thức pha chế thành công");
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
                        {isEdit ? "Cập nhật công thức pha chế" : "Thêm công thức pha chế"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <div className="space-y-2">
                        <Label htmlFor="product-recipe-quantityRequired">Quantity Required</Label>
                        <Input
                            id="product-recipe-quantityRequired"
                            type="number"
                            disabled={isPending}
                            {...register("quantityRequired", { valueAsNumber: true })}
                        />
                        {errors.quantityRequired && (
                            <p className="text-xs text-destructive">
                                {errors.quantityRequired.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="product-recipe-unit">Đơn vị</Label>
                        <Input
                            id="product-recipe-unit"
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
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="product-recipe-active"
                            checked={isActive}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("active", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="product-recipe-active">Đang hoạt động</Label>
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
