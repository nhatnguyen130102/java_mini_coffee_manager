import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { orderDetailConfig } from "../configs/order-detail.config";
import { useOrderDetail } from "../services/order.queries";

interface OrderDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function OrderDetailDialog({
    itemId,
    onClose,
}: OrderDetailDialogProps) {
    const query = useOrderDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={orderDetailConfig}
        />
    );
}
