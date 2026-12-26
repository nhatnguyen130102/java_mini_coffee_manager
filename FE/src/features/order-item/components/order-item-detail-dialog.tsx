import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { orderItemDetailConfig } from "../configs/order-item-detail.config";
import { useOrderItemDetail } from "../services/order-item.queries";

interface OrderItemDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function OrderItemDetailDialog({
    itemId,
    onClose,
}: OrderItemDetailDialogProps) {
    const query = useOrderItemDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={orderItemDetailConfig}
        />
    );
}
