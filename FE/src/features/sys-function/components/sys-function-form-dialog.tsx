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
            controllerName: "",
            methodName: "",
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
            controllerName: item?.controllerName ?? "",
            methodName: item?.methodName ?? "",
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending =
        createMutation.isPending || updateMutation.isPending;

    const apiError =
        createMutation.error ?? updateMutation.error;

    async function onSubmit(values: SysFunctionFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });

                toast.success(
                    "Cập nhật sysfunction thành công"
                );
            } else {
                await createMutation.mutateAsync(values);

                toast.success(
                    "Thêm sysfunction thành công"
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
                            ? "Cập nhật sysfunction"
                            : "Thêm sysfunction"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <FormInput
                        id="sys-function-name"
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
                    <FormInput
                        id="sys-function-description"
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
                    <FormInput
                        id="sys-function-apiPath"
                        name="apiPath"
                        label="Api Path"
                        type="text"
                        placeholder="Nhập api path"
                        required={true}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="sys-function-httpMethod"
                        name="httpMethod"
                        label="Http Method"
                        type="text"
                        placeholder="Nhập http method"
                        required={true}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="sys-function-module"
                        name="module"
                        label="Module"
                        type="text"
                        placeholder="Nhập module"
                        required={false}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="sys-function-permission"
                        name="permission"
                        label="Permission"
                        type="text"
                        placeholder="Nhập permission"
                        required={false}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormCheckbox
                        name="publicApi"
                        label="Public Api"
                        checked={watch_publicApi}
                        disabled={isPending}
                        onCheckedChange={(checked) =>
                            setValue("publicApi", checked === true, {
                                shouldValidate: true,
                                shouldDirty: true,
                            })
                        }
                    />
                    <FormInput
                        id="sys-function-controllerName"
                        name="controllerName"
                        label="Controller Name"
                        type="text"
                        placeholder="Nhập controller name"
                        required={false}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="sys-function-methodName"
                        name="methodName"
                        label="Method Name"
                        type="text"
                        placeholder="Nhập method name"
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
