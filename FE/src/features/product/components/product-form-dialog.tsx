import { useEffect, useMemo, useState } from "react";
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
    useCreateProduct,
    useUpdateProduct,
} from "../services/product.mutations";

import {
    productSchema,
    type ProductFormValues,
} from "../services/product.schema";

import type { Product } from "../types";
import { useUnitDetail, useUnits } from "@/features/unit";
import { useCategories, useCategoryDetail } from "@/features/category";
import { ImageUploader } from "@/components/image-uploader/image-uploader";
import type { ImageUploadValue } from "@/types/file.types";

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

    const [imageValue, setImageValue] = useState<ImageUploadValue>({
        file: null,
        existingFile: null,
        removed: false,
    });

    const resetImage = () => {
        setImageValue({
            file: null,
            existingFile: null,
            removed: false,
        });
    };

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
            imageUrl: "",
            description: "",
            isAvailable: false,
            active: true,
            unitId: 0,
            categoryId: 0,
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

    const {
        data: categoriesData,
        isLoading: isCategoriesLoading,
        isFetching: isCategoriesFetching,
        isError: isCategoriesError,
        error: categoriesError,
        status: categoriesStatus,
        fetchStatus: categoriesFetchStatus,
        refetch: refetchCategories,
    } = useCategories();

    console.log("CATEGORIES DEBUG:", {
        categoriesData,
        isCategoriesLoading,
        isCategoriesFetching,
        isCategoriesError,
        categoriesError,
        categoriesStatus,
        categoriesFetchStatus,
    });
    const {
        data: unitsData,
        isLoading: isUnitsLoading,
        isFetching: isUnitsFetching,
        isError: isUnitsError,
        error: unitsError,
        status: unitsStatus,
        fetchStatus: unitsFetchStatus,
        refetch: refetchUnits,
    } = useUnits();
    console.log("UNITS DEBUG:", {
        unitsData,
        isUnitsLoading,
        isUnitsFetching,
        isUnitsError,
        unitsError,
        unitsStatus,
        unitsFetchStatus,
    });
    const units = Array.isArray(unitsData)
        ? unitsData
        : unitsData?.items ?? [];

    const categories = Array.isArray(categoriesData)
        ? categoriesData
        : categoriesData?.items ?? [];

    const { data: unitDetail, isLoading: isUnitDetailLoading } = useUnitDetail(
        open && item ? item?.unit?.id : null
    );

    const { data: categoryDetail, isLoading: isCategoryDetailLoading } = useCategoryDetail(
        open && item ? item?.category?.id : null
    );

    const matchedUnitId = useMemo(() => {
        if (unitDetail?.id) return unitDetail.id;
        if (item?.unit?.name) {
            const matched = units.find((r) => r.name === item?.unit?.name);
            return matched?.id ?? 0;
        }
        return 0;
    }, [unitDetail, item, units]);

    const availableUnits = units.filter(
        (unit) => unit.active || unit.id === matchedUnitId
    );

    const matchedCategoryId = useMemo(() => {
        if (categoryDetail?.id) return categoryDetail.id;
        if (item?.category?.name) {
            const matched = categories.find((r) => r.name === item?.category?.name);
            return matched?.id ?? 0;
        }
        return 0;
    }, [unitDetail, item, units]);

    const availableCategories = categories.filter(
        (category) => category.active || category.id === matchedCategoryId
    );


    const isPending =
        createMutation.isPending || updateMutation.isPending;
    const isInitializing = isEdit && isUnitDetailLoading && isCategoryDetailLoading;

    const apiError =
        createMutation.error ?? updateMutation.error;

    async function onSubmit(values: ProductFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });

                toast.success(
                    "Cập nhật sản phẩm thành công"
                );
            } else {
                await createMutation.mutateAsync(values);

                toast.success(
                    "Thêm sản phẩm thành công"
                );
            }

            onOpenChange(false);
        } catch {
            // Lỗi được hiển thị từ mutation.error
        }
    }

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
            imageUrl: item?.imageUrl ?? "",
            description: item?.description ?? "",
            isAvailable: Boolean(item?.isAvailable),
            active: item?.active ?? true,
            categoryId: isEdit ? matchedCategoryId : 0,
            unitId: isEdit ? matchedUnitId : 0,
        });
    }, [open, item, isEdit, matchedUnitId, matchedCategoryId, reset, resetCreateMutation, resetUpdateMutation]);

    const handleOpenChange = (open: boolean) => {
        if (!open) {
            form.reset();
            resetImage();
        }

        onOpenChange(open);
    };

    return (
        <Dialog
            open={open}
            onOpenChange={(value) => {
                if (!isPending) handleOpenChange(value);
            }}
        >
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>
                        {isEdit
                            ? "Cập nhật sản phẩm"
                            : "Thêm sản phẩm"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <FormInput
                        id="product-name"
                        name="name"
                        label="Tên"
                        type="text"
                        placeholder="Nhập tên"
                        required={true}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />

                    {/* unit */}
                    <FormSelect
                        name="unitId"
                        label="Đơn vị tính"
                        required
                        valueAsNumber
                        placeholder="Chọn đơn vị tính"
                        options={availableUnits.map((unit) => ({
                            label: unit.name,
                            value: unit.id,
                        }))}
                        loading={isUnitsLoading}
                        fetchError={
                            isUnitsError
                                ? "Không thể tải danh sách đơn vị."
                                : undefined
                        }
                        onRetry={() => refetchUnits()}
                        disabled={isPending || isInitializing}
                        control={control}
                        errors={errors}
                    />

                    {/* categories */}
                    <FormSelect
                        name="categoryId"
                        label="Đơn vị tính"
                        required
                        valueAsNumber
                        placeholder="Chọn danh mục"
                        options={availableCategories.map((category) => ({
                            label: category.name,
                            value: category.id,
                        }))}
                        loading={isCategoriesLoading}
                        fetchError={
                            isCategoriesError
                                ? "Không thể tải danh sách danh mục."
                                : undefined
                        }
                        onRetry={() => refetchCategories()}
                        disabled={isPending || isInitializing}
                        control={control}

                        errors={errors}
                    />

                    <FormInput
                        id="product-price"
                        name="price"
                        label="Giá bán"
                        isCurrency={true}
                        required={true}
                        disabled={isPending}
                        register={register}
                        control={control}
                        errors={errors}
                    />
                    <FormInput
                        id="product-costPrice"
                        name="costPrice"
                        label="Giá vốn"
                        isCurrency={true}
                        required={false}
                        disabled={isPending}
                        register={register}
                        control={control}
                        errors={errors}
                    />
                    <FormInput
                        id="product-imageUrl"
                        name="imageUrl"
                        label="Hình ảnh"
                        type="text"
                        placeholder="Nhập hình ảnh"
                        required={false}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="product-description"
                        name="description"
                        label="Mô tả"
                        type="text"
                        placeholder="Nhập mô tả"
                        required={false}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormCheckbox
                        name="isAvailable"
                        label="Còn bán"
                        checked={watch_isAvailable}
                        disabled={isPending}
                        onCheckedChange={(checked) =>
                            setValue("isAvailable", checked === true, {
                                shouldValidate: true,
                                shouldDirty: true,
                            })
                        }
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

                    <ImageUploader
                        value={imageValue}
                        onChange={setImageValue}
                        defaultAspect="4:3"
                        maxSizeMB={5}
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
                            onClick={() => handleOpenChange(false)}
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
