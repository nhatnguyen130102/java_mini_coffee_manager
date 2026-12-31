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
import { useDeleteOrder } from "../services/order.mutations";
import type { Order } from "../types";

interface OrderDeleteDialogProps {
    item: Order | null;
    onClose: () => void;
    onDeleted?: () => void;
}

export function OrderDeleteDialog({
    item,
    onClose,
    onDeleted,
}: OrderDeleteDialogProps) {
    const deleteMutation = useDeleteOrder();
    const { reset } = deleteMutation;

    useEffect(() => {
        if (!item) reset();
    }, [item, reset]);

    async function handleDelete() {
        if (!item) return;

        try {
            await deleteMutation.mutateAsync({ id: item.id, soft: false });
            toast.success("Đã xóa đơn hàng");
            onDeleted?.();
            onClose();
        } catch {
            // Giữ popup mở và hiển thị lỗi từ deleteMutation.error
        }
    }

    return (
        <AlertDialog
            open={Boolean(item)}
            onOpenChange={(open) => {
                if (!open && !deleteMutation.isPending) onClose();
            }}
        >
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Xóa đơn hàng?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Bạn có chắc muốn xóa bản ghi 
                        <strong>{item?.code ?? `#${item?.id}`}</strong>?
                        Bản ghi sẽ được chuyển sang trạng thái đã khóa.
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
