import { useEffect, useMemo } from "react";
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
import { useRoles } from "@/features/role";
import { useUserDetail } from "../services/users.queries";
import { useCreateUser, useUpdateUser } from "../services/users.mutations";
import { userSchema, type UserFormValues } from "../services/user.schema";
import type { User } from "../types";
import { FormInput } from "@/components/shared/form-input";
import { FormSelect } from "@/components/shared/form-input-select";

interface UserFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    user?: User | null;
}

export function UserFormDialog({
    open,
    onOpenChange,
    user,
}: UserFormDialogProps) {
    const isEdit = Boolean(user);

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

    // Chuẩn hóa dữ liệu thành Role[]
    const roles = Array.isArray(rolesData)
        ? rolesData
        : rolesData?.items ?? [];

    const { data: userDetail, isLoading: isDetailLoading } = useUserDetail(
        open && user ? user.id : null
    );

    const createMutation = useCreateUser();
    const updateMutation = useUpdateUser();
    const { reset: resetCreateMutation } = createMutation;
    const { reset: resetUpdateMutation } = updateMutation;

    const matchedRoleId = useMemo(() => {
        if (userDetail?.role?.id) return userDetail.role.id;
        if (user?.roleName) {
            const matched = roles.find((r) => r.name === user.roleName);
            return matched?.id ?? 0;
        }
        return 0;
    }, [userDetail, user, roles]);

    const form = useForm<UserFormValues>({
        resolver: zodResolver(userSchema),
        defaultValues: {
            username: "",
            email: "",
            fullName: "",
            phoneNumber: "",
            address: "",
            password: "",
            roleId: 0,
            active: true,
        },
    });

    const {
        control,
        register,
        handleSubmit,
        reset,
        setError,
        setValue,
        formState: { errors },
    } = form;

    const isActive = useWatch({ control, name: "active", defaultValue: true });

    // Reset form + lỗi API cũ khi mở dialog hoặc dữ liệu chi tiết load xong
    useEffect(() => {
        if (!open) {
            resetCreateMutation();
            resetUpdateMutation();
            return;
        }

        const source = isEdit ? userDetail ?? user : null;
        reset({
            username: source?.username ?? "",
            email: source?.email ?? "",
            fullName: source?.fullName ?? "",
            phoneNumber: source?.phoneNumber ?? "",
            address: source?.address ?? "",
            password: "",
            roleId: isEdit ? matchedRoleId : 0,
            active: source?.active ?? true,
        });
    }, [
        open,
        isEdit,
        user,
        userDetail,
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
        if (isRolesLoading || isRolesError) return;

        const phoneNumber = values.phoneNumber.trim() || null;
        const address = values.address.trim() || null;

        try {
            if (isEdit && user) {
                const { password, ...rest } = values;
                await updateMutation.mutateAsync({
                    id: user.id,
                    payload: {
                        ...rest,
                        phoneNumber,
                        address,
                        ...(password.trim() ? { password } : {}),
                    },
                });
                toast.success("Cập nhật người dùng thành công");
            } else {
                if (!values.password.trim()) {
                    setError("password", {
                        type: "manual",
                        message: "Vui lòng nhập mật khẩu",
                    });
                    return;
                }
                await createMutation.mutateAsync({
                    ...values,
                    phoneNumber,
                    address,
                    password: values.password,
                });
                toast.success("Tạo người dùng thành công");
            }

            onOpenChange(false);
        } catch {
            // Lỗi được hiển thị trực tiếp trong form từ mutation.error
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
                        {isEdit ? "Cập nhật người dùng" : "Thêm người dùng"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                >
                    <div className="grid gap-4 sm:grid-cols-2">
                        {/* Username */}
                        <FormInput
                            name="username"
                            label="Tên đăng nhập"
                            placeholder="Nhập tên đăng nhập"
                            required
                            register={register}
                            errors={errors}
                            disabled={isPending || isInitializing || isEdit}
                        />

                        {/* Full Name */}
                        <FormInput
                            name="fullName"
                            label="Họ và tên"
                            placeholder="Nhập họ và tên"
                            required
                            register={register}
                            errors={errors}
                            disabled={isPending || isInitializing || isEdit}
                        />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        {/* Email */}
                        <FormInput
                            name="email"
                            label="Email"
                            placeholder="Nhập email"
                            required
                            register={register}
                            errors={errors}
                            disabled={isPending || isInitializing || isEdit}
                        />

                        {/* Phone */}
                        <FormInput
                            name="phoneNumber"
                            label="Số điện thoại"
                            placeholder="Nhập số điện thoại"
                            required
                            register={register}
                            errors={errors}
                            disabled={isPending || isInitializing || isEdit}
                        />
                    </div>

                    {/* Address */}
                    <FormInput
                        name="address"
                        label="Địa chỉ"
                        placeholder="Nhập địa chỉ"
                        required
                        register={register}
                        errors={errors}
                        disabled={isPending || isInitializing || isEdit}
                    />

                    <div className="grid gap-4 sm:grid-cols-2">
                        {/* Password */}
                        <FormInput
                            name="password"
                            label="Mật khẩu"
                            type="password"
                            autoComplete="new-password"
                            placeholder={
                                isEdit
                                    ? "Để trống nếu không đổi"
                                    : "Nhập mật khẩu"
                            }
                            required={!isEdit}
                            disabled={isPending || isInitializing}
                            register={register}
                            errors={errors}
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
                            register={register}
                            errors={errors}
                        />
                    </div>

                    {/* Active */}
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="user-active"
                            checked={isActive}
                            disabled={isPending || isInitializing}
                            onCheckedChange={(checked) =>
                                setValue("active", checked === true, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                        />
                        <Label htmlFor="user-active">Đang hoạt động</Label>
                    </div>

                    {/* API Error */}
                    {apiError && (
                        <p
                            role="alert"
                            className="rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive"
                        >
                            {apiError instanceof Error
                                ? apiError.message
                                : "Không thể lưu người dùng. Vui lòng thử lại."}
                        </p>
                    )}

                    {/* Actions */}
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
                            disabled={
                                isPending ||
                                isInitializing ||
                                isRolesLoading ||
                                isRolesError ||
                                availableRoles.length === 0
                            }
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
