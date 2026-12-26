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
    useCreateProduct,
    useUpdateProduct,
} from "../services/product.mutations";
import {
    productSchema,
    type ProductFormValues,
} from "../services/product.schema";
import type { Product } from "../types";

interface ProductFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: Product | null;
}

export function ProductFormDialog({
    open,
    onOpenChange,
    item,
}: ProductFormDialogProps) {
    const isEdit = Boolean(item);
    // TODO: Bổ sung chọn quan hệ cho: category

    const createMutation = useCreateProduct();
    const updateMutation = useUpdateProduct();
    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const form = useForm<ProductFormValues>({
        resolver: zodResolver(productSchema),
        defaultValues: {
            name: "",
            price: 0,
            costPrice: 0,
            unit: "",
            imageUrl: "",
            description: "",
            isAvailable: false,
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

    const watch_isAvailable = useWatch({ control, name: "isAvailable", defaultValue: false });
    const isActive = useWatch({ control, name: "active", defaultValue: true });

    useEffect(() => {
        if (!open) {
            resetCreateMutation();
            resetUpdateMutation();
            return;
        }

        reset({
            name: item?.name ?? "",
            price: item?.price ?? 0,
            costPrice: item?.costPrice ?? 0,
            unit: item?.unit ?? "",
            imageUrl: item?.imageUrl ?? "",
            description: item?.description ?? "",
            isAvailable: Boolean(item?.isAvailable),
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending = createMutation.isPending || updateMutation.isPending;
    const apiError = createMutation.error ?? updateMutation.error;

    async function onSubmit(values: ProductFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });
                toast.success("Cập nhật sản phẩm thành công");
            } else {
                await createMutation.mutateAsync(values);
                toast.success("Thêm sản phẩm thành công");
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
                        {isEdit ? "Cập nhật sản phẩm" : "Thêm sản phẩm"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <div className="space-y-2">
                        <Label htmlFor="product-name">Tên</Label>
                        <Input
                            id="product-name"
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
                        <Label htmlFor="product-price">Giá bán</Label>
                        <Input
                            id="product-price"
                            type="number"
                            disabled={isPending}
                            {...register("price", { valueAsNumber: true })}
                        />
                        {errors.price && (
                            <p className="text-xs text-destructive">
                                {errors.price.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="product-costPrice">Giá vốn</Label>
                        <Input
                            id="product-costPrice"
                            type="number"
                            disabled={isPending}
                            {...register("costPrice", { valueAsNumber: true })}
                        />
                        {errors.costPrice && (
                            <p className="text-xs text-destructive">
                                {errors.costPrice.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="product-unit">Đơn vị</Label>
                        <Input
                            id="product-unit"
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
                        <Label htmlFor="product-imageUrl">Hình ảnh</Label>
                        <Input
                            id="product-imageUrl"
                            placeholder="Nhập hình ảnh"
                            disabled={isPending}
                            {...register("imageUrl")}
                        />
                        {errors.imageUrl && (
                            <p className="text-xs text-destructive">
                                {errors.imageUrl.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="product-description">Mô tả</Label>
                        <Input
                            id="product-description"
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
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="product-isAvailable"
                            checked={watch_isAvailable}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("isAvailable", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="product-isAvailable">Còn bán</Label>
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="product-active"
                            checked={isActive}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("active", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="product-active">Đang hoạt động</Label>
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
