import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { unitDetailConfig } from "../configs/unit-detail.config";
import { useUnitDetail } from "../services/unit.queries";

interface UnitDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function UnitDetailDialog({
    itemId,
    onClose,
}: UnitDetailDialogProps) {
    const query = useUnitDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={unitDetailConfig}
        />
    );
}
