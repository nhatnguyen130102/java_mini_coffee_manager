import { useEffect, useMemo } from "react";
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
import { FormCheckbox } from "@/components/shared/form-checkbox";


import {
    useCreateUser,
    useUpdateUser,
} from "../services/user.mutations";

import {
    createUserSchema,
    updateUserSchema,
    type UserFormValues,
} from "../services/user.schema";

import type { User } from "../types";
import { FormSelect } from "@/components/shared/form-input-select";
import { useUserDetail } from "../services/user.queries";
import { useRoles } from "@/features/role";

interface UserFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: User | null;
}

export function UserFormDialog({
    open,
    onOpenChange,
    item,
}: UserFormDialogProps) {
    const isEdit = Boolean(item);
    // TODO: Bổ sung chọn quan hệ cho: role
    const {
        data: rolesData,
        isLoading: isRolesLoading,
        isFetching: isRolesFetching,
        isError: isRolesError,
        error: rolesError,
        status: rolesStatus,
        fetchStatus: rolesFetchStatus,
        refetch: refetchRoles,
    } = useRoles();
    console.log("ROLES DEBUG:", {
        rolesData,
        isRolesLoading,
        isRolesFetching,
        isRolesError,
        rolesError,
        rolesStatus,
        rolesFetchStatus,
    });
    const roles = Array.isArray(rolesData)
        ? rolesData
        : rolesData?.items ?? [];

    const { data: userDetail, isLoading: isDetailLoading } = useUserDetail(
        open && item ? item.id : null
    );

    const createMutation = useCreateUser();
    const updateMutation = useUpdateUser();

    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const matchedRoleId = useMemo(() => {
        if (userDetail?.role?.id) return userDetail.role.id;
        if (item?.roleName) {
            const matched = roles.find((r) => r.name === item.roleName);
            return matched?.id ?? 0;
        }
        return 0;
    }, [userDetail, item, roles]);

    const form = useForm<UserFormValues>({
        resolver: zodResolver(
            isEdit ? updateUserSchema : createUserSchema
        ),

        defaultValues: {
            username: "",
            email: "",
            phoneNumber: "",
            fullName: "",
            address: "",
            dateOfBirth: "",
            active: true,
            roleId: 0,
            password: "",
            confirmPassword: "",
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
            username: item?.username ?? "",
            email: item?.email ?? "",
            phoneNumber: item?.phoneNumber ?? "",
            fullName: item?.fullName ?? "",
            address: item?.address ?? "",
            dateOfBirth: item?.dateOfBirth ?? "",
            active: item?.active ?? true,

            roleId: isEdit ? matchedRoleId : 0,

            password: "",
            confirmPassword: "",
        });

    }, [
        open,
        item,
        isEdit,
        matchedRoleId,
        reset,
        resetCreateMutation,
        resetUpdateMutation,
    ]);

    const isPending = createMutation.isPending || updateMutation.isPending;
    const isInitializing = isEdit && isDetailLoading;

    const apiError = createMutation.error ?? updateMutation.error;
    const availableRoles = roles.filter(
        (role) => role.active || role.id === matchedRoleId
    );

    async function onSubmit(values: UserFormValues) {
        try {
            // Loại confirmPassword khỏi dữ liệu gửi API
            const { confirmPassword, ...payload } = values;

            if (isEdit && item) {

                // Không gửi password nếu không thay đổi
                const updatePayload = { ...payload };

                if (!updatePayload.password) {
                    delete (updatePayload as Partial<typeof updatePayload>)
                        .password;
                }

                await updateMutation.mutateAsync({
                    id: item.id,
                    payload: updatePayload,
                });

                toast.success("Cập nhật người dùng thành công");

            } else {

                await createMutation.mutateAsync(payload);

                toast.success("Thêm người dùng thành công");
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
                            ? "Cập nhật người dùng"
                            : "Thêm người dùng"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <FormInput
                        id="user-username"
                        name="username"
                        label="Tên đăng nhập"
                        type="text"
                        placeholder="Nhập tên đăng nhập"
                        required={true}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="user-email"
                        name="email"
                        label="Email"
                        type="email"
                        placeholder="Nhập email"
                        required={true}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="user-phoneNumber"
                        name="phoneNumber"
                        label="Số điện thoại"
                        type="tel"
                        placeholder="Nhập số điện thoại"
                        required={false}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="user-fullName"
                        name="fullName"
                        label="Họ tên"
                        type="text"
                        placeholder="Nhập họ tên"
                        required={false}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="user-address"
                        name="address"
                        label="Địa chỉ"
                        type="text"
                        placeholder="Nhập địa chỉ"
                        required={false}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />
                    <FormInput
                        id="user-dateOfBirth"
                        name="dateOfBirth"
                        label="Ngày sinh"
                        type="date"
                        required={false}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                    />

                    {/* Role */}
                    <FormSelect
                        name="roleId"
                        label="Vai trò"
                        required
                        valueAsNumber
                        placeholder="Chọn vai trò"
                        options={availableRoles.map((role) => ({
                            label: role.name,
                            value: role.id,
                        }))}
                        loading={isRolesLoading}
                        fetchError={
                            isRolesError
                                ? "Không thể tải danh sách vai trò."
                                : undefined
                        }
                        onRetry={() => refetchRoles()}
                        disabled={isPending || isInitializing}
                        errors={errors}
                        control={control}
                    />

                    {/* Password */}
                    <FormInput
                        id="user-password"
                        name="password"
                        label={isEdit ? "Mật khẩu mới" : "Mật khẩu"}
                        type="password"
                        placeholder={
                            isEdit
                                ? "Để trống nếu không đổi mật khẩu"
                                : "Nhập mật khẩu"
                        }
                        required={!isEdit}
                        disabled={isPending}
                        register={register}
                        errors={errors}
                        control={control}
                        maskable={true}
                    />

                    {/* Confirm Password */}
                    {
                        !isEdit ? (<FormInput
                            id="user-confirmPassword"
                            name="confirmPassword"
                            label="Xác nhận mật khẩu"
                            type="password"
                            placeholder={
                                isEdit
                                    ? "Xác nhận nếu đổi mật khẩu"
                                    : "Nhập lại mật khẩu"
                            }
                            required={!isEdit}
                            disabled={isPending}
                            register={register}
                            errors={errors}
                            control={control}
                            maskable={true}
                        />) : null
                    }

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
