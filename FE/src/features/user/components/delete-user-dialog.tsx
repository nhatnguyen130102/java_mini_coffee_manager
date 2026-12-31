import { useEffect } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "@/lib/toast";

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useDeleteUser } from "../services/users.mutations";
import type { User } from "../types";

interface DeleteUserDialogProps {
    user: User | null;
    onClose: () => void;
    onDeleted?: () => void;
}

export function DeleteUserDialog({
    user,
    onClose,
    onDeleted,
}: DeleteUserDialogProps) {
    const deleteMutation = useDeleteUser();
    const { reset } = deleteMutation;

    useEffect(() => {
        if (!user) reset();
    }, [user, reset]);

    async function handleDelete() {
        if (!user) return;

        try {
            await deleteMutation.mutateAsync({ id: user.id, soft: false });
            toast.success(`Đã xóa người dùng ${user.username}`);
            onDeleted?.();
            onClose();
        } catch {
            // Giữ popup mở và hiển thị lỗi từ deleteMutation.error
        }
    }

    return (
        <AlertDialog
            open={Boolean(user)}
            onOpenChange={(open) => {
                if (!open && !deleteMutation.isPending) onClose();
            }}
        >
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Xóa người dùng?</AlertDialogTitle>

                    <AlertDialogDescription>
                        Bạn có chắc muốn xóa tài khoản{" "}
                        <strong>{user?.username}</strong>?
                        Tài khoản sẽ được chuyển sang trạng thái đã khóa.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                {deleteMutation.isError && (
                    <p role="alert" className="text-sm text-destructive">
                        {deleteMutation.error instanceof Error
                            ? deleteMutation.error.message
                            : "Xóa thất bại. Vui lòng thử lại."}
                    </p>
                )}

                <AlertDialogFooter>
                    <AlertDialogCancel disabled={deleteMutation.isPending}>
                        Hủy
                    </AlertDialogCancel>

                    <AlertDialogAction
                        variant="destructive"
                        disabled={deleteMutation.isPending}
                        onClick={(event) => {
                            event.preventDefault();
                            void handleDelete();
                        }}
                    >
                        {deleteMutation.isPending && (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        )}
                        {deleteMutation.isPending ? "Đang xóa..." : "Xóa"}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
