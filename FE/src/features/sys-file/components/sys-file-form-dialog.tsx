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

    const isPending = createMutation.isPending || updateMutation.isPending;
    const apiError = createMutation.error ?? updateMutation.error;

    async function onSubmit(values: SysFileFormValues) {
        try {
            if (isEdit && item) {
                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: values,
                });
                toast.success("Cập nhật sysfile thành công");
            } else {
                await createMutation.mutateAsync(values);
                toast.success("Thêm sysfile thành công");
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
                        {isEdit ? "Cập nhật sysfile" : "Thêm sysfile"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <div className="space-y-2">
                        <Label htmlFor="sys-file-fileName">File Name</Label>
                        <Input
                            id="sys-file-fileName"
                            placeholder="Nhập file name"
                            disabled={isPending}
                            {...register("fileName")}
                        />
                        {errors.fileName && (
                            <p className="text-xs text-destructive">
                                {errors.fileName.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="sys-file-storedName">Stored Name</Label>
                        <Input
                            id="sys-file-storedName"
                            placeholder="Nhập stored name"
                            disabled={isPending}
                            {...register("storedName")}
                        />
                        {errors.storedName && (
                            <p className="text-xs text-destructive">
                                {errors.storedName.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="sys-file-filePath">File Path</Label>
                        <Input
                            id="sys-file-filePath"
                            placeholder="Nhập file path"
                            disabled={isPending}
                            {...register("filePath")}
                        />
                        {errors.filePath && (
                            <p className="text-xs text-destructive">
                                {errors.filePath.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="sys-file-fileType">File Type</Label>
                        <Input
                            id="sys-file-fileType"
                            placeholder="Nhập file type"
                            disabled={isPending}
                            {...register("fileType")}
                        />
                        {errors.fileType && (
                            <p className="text-xs text-destructive">
                                {errors.fileType.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="sys-file-mimeType">Mime Type</Label>
                        <Input
                            id="sys-file-mimeType"
                            placeholder="Nhập mime type"
                            disabled={isPending}
                            {...register("mimeType")}
                        />
                        {errors.mimeType && (
                            <p className="text-xs text-destructive">
                                {errors.mimeType.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="sys-file-fileSize">File Size</Label>
                        <Input
                            id="sys-file-fileSize"
                            type="number"
                            disabled={isPending}
                            {...register("fileSize", { valueAsNumber: true })}
                        />
                        {errors.fileSize && (
                            <p className="text-xs text-destructive">
                                {errors.fileSize.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="sys-file-extension">Extension</Label>
                        <Input
                            id="sys-file-extension"
                            placeholder="Nhập extension"
                            disabled={isPending}
                            {...register("extension")}
                        />
                        {errors.extension && (
                            <p className="text-xs text-destructive">
                                {errors.extension.message}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="sys-file-description">Mô tả</Label>
                        <Input
                            id="sys-file-description"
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
                            id="sys-file-active"
                            checked={isActive}
                            disabled={isPending}
                            onCheckedChange={(checked) =>
                                setValue("active", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="sys-file-active">Đang hoạt động</Label>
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
