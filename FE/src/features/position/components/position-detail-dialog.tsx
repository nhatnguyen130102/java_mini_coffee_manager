import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { positionDetailConfig } from "../configs/position-detail.config";
import { usePositionDetail } from "../services/position.queries";

interface PositionDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function PositionDetailDialog({
    itemId,
    onClose,
}: PositionDetailDialogProps) {
    const query = usePositionDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={positionDetailConfig}
        />
    );
}
