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
    useCreateSysFunction,
    useUpdateSysFunction,
} from "../services/sys-function.mutations";
import {
    sysFunctionSchema,
    type SysFunctionFormValues,
} from "../services/sys-function.schema";
import type { SysFunction } from "../types";

interface SysFunctionFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: SysFunction | null;
}

export function SysFunctionFormDialog({
    open,
    onOpenChange,
    item,
}: SysFunctionFormDialogProps) {
    const isEdit = Boolean(item);
    const createMutation = useCreateSysFunction();
    const updateMutation = useUpdateSysFunction();
    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const form = useForm<SysFunctionFormValues>({
        resolver: zodResolver(sysFunctionSchema),
        defaultValues: {
            name: "",
            description: "",
            apiPath: "",
            httpMethod: "",
            module: "",
            permission: "",
            publicApi: false,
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

    const watch_publicApi = useWatch({ control, name: "publicApi", defaultValue: false });
    const isActive = useWatch({ control, name: "active", defaultValue: true });

    useEffect(() => {
        if (!open) {
            resetCreateMutation();
            resetUpdateMutation();
            return;
        }

        reset({
            name: item?.name ?? "",
            description: item?.description ?? "",
            apiPath: item?.apiPath ?? "",
            httpMethod: item?.httpMethod ?? "",
            module: item?.module ?? "",
            permission: item?.permission ?? "",
            publicApi: Boolean(item?.publicApi),
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending = createMutation.isPending || updateMutation.isPending;
    const apiError = createMutation.error ?? updateMutation.error;

    async function onSubmit(values: SysFunctionFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });
                toast.success("Cập nhật sysfunction thành công");
            } else {
                await createMutation.mutateAsync(values);
                toast.success("Thêm sysfunction thành công");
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
                        {isEdit ? "Cập nhật sysfunction" : "Thêm sysfunction"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <div className="space-y-2">
                        <Label htmlFor="sys-function-name">Tên</Label>
                        <Input
                            id="sys-function-name"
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
                        <Label htmlFor="sys-function-description">Mô tả</Label>
                        <Input
                            id="sys-function-description"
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
                    <div className="space-y-2">
                        <Label htmlFor="sys-function-apiPath">Api Path</Label>
                        <Input
                            id="sys-function-apiPath"
                            placeholder="Nhập api path"
                            disabled={isPending}
                            {...register("apiPath")}
                        />
                        {errors.apiPath && (
                            <p className="text-xs text-destructive">
                                {errors.apiPath.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="sys-function-httpMethod">Http Method</Label>
                        <Input
                            id="sys-function-httpMethod"
                            placeholder="Nhập http method"
                            disabled={isPending}
                            {...register("httpMethod")}
                        />
                        {errors.httpMethod && (
                            <p className="text-xs text-destructive">
                                {errors.httpMethod.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="sys-function-module">Module</Label>
                        <Input
                            id="sys-function-module"
                            placeholder="Nhập module"
                            disabled={isPending}
                            {...register("module")}
                        />
                        {errors.module && (
                            <p className="text-xs text-destructive">
                                {errors.module.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="sys-function-permission">Permission</Label>
                        <Input
                            id="sys-function-permission"
                            placeholder="Nhập permission"
                            disabled={isPending}
                            {...register("permission")}
                        />
                        {errors.permission && (
                            <p className="text-xs text-destructive">
                                {errors.permission.message}
                            </p>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="sys-function-publicApi"
                            checked={watch_publicApi}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("publicApi", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="sys-function-publicApi">Public Api</Label>
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="sys-function-active"
                            checked={isActive}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("active", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="sys-function-active">Đang hoạt động</Label>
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
