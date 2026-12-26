import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { inventoryTransactionDetailConfig } from "../configs/inventory-transaction-detail.config";
import { useInventoryTransactionDetail } from "../services/inventory-transaction.queries";

interface InventoryTransactionDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function InventoryTransactionDetailDialog({
    itemId,
    onClose,
}: InventoryTransactionDetailDialogProps) {
    const query = useInventoryTransactionDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={inventoryTransactionDetailConfig}
        />
    );
}
