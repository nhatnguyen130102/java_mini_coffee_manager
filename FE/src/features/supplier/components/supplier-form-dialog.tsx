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
    useCreateSupplier,
    useUpdateSupplier,
} from "../services/supplier.mutations";
import {
    supplierSchema,
    type SupplierFormValues,
} from "../services/supplier.schema";
import type { Supplier } from "../types";

interface SupplierFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: Supplier | null;
}

export function SupplierFormDialog({
    open,
    onOpenChange,
    item,
}: SupplierFormDialogProps) {
    const isEdit = Boolean(item);
    const createMutation = useCreateSupplier();
    const updateMutation = useUpdateSupplier();
    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const form = useForm<SupplierFormValues>({
        resolver: zodResolver(supplierSchema),
        defaultValues: {
            name: "",
            contactName: "",
            phoneNumber: "",
            email: "",
            address: "",
            taxCode: "",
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
            contactName: item?.contactName ?? "",
            phoneNumber: item?.phoneNumber ?? "",
            email: item?.email ?? "",
            address: item?.address ?? "",
            taxCode: item?.taxCode ?? "",
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending = createMutation.isPending || updateMutation.isPending;
    const apiError = createMutation.error ?? updateMutation.error;

    async function onSubmit(values: SupplierFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });
                toast.success("Cập nhật nhà cung cấp thành công");
            } else {
                await createMutation.mutateAsync(values);
                toast.success("Thêm nhà cung cấp thành công");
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
                        {isEdit ? "Cập nhật nhà cung cấp" : "Thêm nhà cung cấp"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <div className="space-y-2">
                        <Label htmlFor="supplier-name">Tên</Label>
                        <Input
                            id="supplier-name"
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
                        <Label htmlFor="supplier-contactName">Contact Name</Label>
                        <Input
                            id="supplier-contactName"
                            placeholder="Nhập contact name"
                            disabled={isPending}
                            {...register("contactName")}
                        />
                        {errors.contactName && (
                            <p className="text-xs text-destructive">
                                {errors.contactName.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="supplier-phoneNumber">Số điện thoại</Label>
                        <Input
                            id="supplier-phoneNumber"
                            placeholder="Nhập số điện thoại"
                            disabled={isPending}
                            {...register("phoneNumber")}
                        />
                        {errors.phoneNumber && (
                            <p className="text-xs text-destructive">
                                {errors.phoneNumber.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="supplier-email">Email</Label>
                        <Input
                            id="supplier-email"
                            placeholder="Nhập email"
                            disabled={isPending}
                            {...register("email")}
                        />
                        {errors.email && (
                            <p className="text-xs text-destructive">
                                {errors.email.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="supplier-address">Địa chỉ</Label>
                        <Input
                            id="supplier-address"
                            placeholder="Nhập địa chỉ"
                            disabled={isPending}
                            {...register("address")}
                        />
                        {errors.address && (
                            <p className="text-xs text-destructive">
                                {errors.address.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="supplier-taxCode">Tax Code</Label>
                        <Input
                            id="supplier-taxCode"
                            placeholder="Nhập tax code"
                            disabled={isPending}
                            {...register("taxCode")}
                        />
                        {errors.taxCode && (
                            <p className="text-xs text-destructive">
                                {errors.taxCode.message}
                            </p>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="supplier-active"
                            checked={isActive}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("active", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="supplier-active">Đang hoạt động</Label>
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
