import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { supplierDetailConfig } from "../configs/supplier-detail.config";
import { useSupplierDetail } from "../services/supplier.queries";

interface SupplierDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function SupplierDetailDialog({
    itemId,
    onClose,
}: SupplierDetailDialogProps) {
    const query = useSupplierDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={supplierDetailConfig}
        />
    );
}
