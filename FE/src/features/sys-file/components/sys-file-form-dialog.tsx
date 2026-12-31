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
    useCreateSysFile,
    useUpdateSysFile,
} from "../services/sys-file.mutations";

import {
    sysFileSchema,
    type SysFileFormValues,
} from "../services/sys-file.schema";

import type { SysFile } from "../types";

interface SysFileFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: SysFile | null;
}

export function SysFileFormDialog({
    open,
    onOpenChange,
    item,
}: SysFileFormDialogProps) {
    const isEdit = Boolean(item);

    const createMutation = useCreateSysFile();
    const updateMutation = useUpdateSysFile();

    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const form = useForm<SysFileFormValues>({
        resolver: zodResolver(sysFileSchema),
        defaultValues: {
            fileName: "",
            storedName: "",
            filePath: "",
            fileType: "",
            mimeType: "",
            fileSize: 0,
            extension: "",
            description: "",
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
            fileName: item?.fileName ?? "",
            storedName: item?.storedName ?? "",
            filePath: item?.filePath ?? "",
            fileType: item?.fileType ?? "",
            mimeType: item?.mimeType ?? "",
            fileSize: item?.fileSize ?? 0,
            extension: item?.extension ?? "",
            description: item?.description ?? "",
            active: item?.active ?? true,
        });
    }, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending =
        createMutation.isPending || updateMutation.isPending;

    const apiError =
        createMutation.error ?? updateMutation.error;

    async function onSubmit(values: SysFileFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });

                toast.success(
                    "Cập nhật sysfile thành công"
                );
            } else {
                await createMutation.mutateAsync(values);

                toast.success(
                    "Thêm sysfile thành công"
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
                            ? "Cập nhật sysfile"
                            : "Thêm sysfile"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <FormInput
                        id="sys-file-fileName"
                        name="fileName"
                        label="File Name"
                        type="text"
                        placeholder="Nhập file name"
                        required={true}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="sys-file-storedName"
                        name="storedName"
                        label="Stored Name"
                        type="text"
                        placeholder="Nhập stored name"
                        required={true}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="sys-file-filePath"
                        name="filePath"
                        label="File Path"
                        type="text"
                        placeholder="Nhập file path"
                        required={true}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="sys-file-fileType"
                        name="fileType"
                        label="File Type"
                        type="text"
                        placeholder="Nhập file type"
                        required={false}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="sys-file-mimeType"
                        name="mimeType"
                        label="Mime Type"
                        type="text"
                        placeholder="Nhập mime type"
                        required={false}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                                id="sys-file-fileSize"
                                name="fileSize"
                                label="File Size"
                                type="number"
                                required={false}
                                disabled={isPending}
                                register={register}
                                errors={errors}
                            />
                    <FormInput
                        id="sys-file-extension"
                        name="extension"
                        label="Extension"
                        type="text"
                        placeholder="Nhập extension"
                        required={false}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="sys-file-description"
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
