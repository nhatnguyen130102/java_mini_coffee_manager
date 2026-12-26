import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { workShiftDetailConfig } from "../configs/work-shift-detail.config";
import { useWorkShiftDetail } from "../services/work-shift.queries";

interface WorkShiftDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function WorkShiftDetailDialog({
    itemId,
    onClose,
}: WorkShiftDetailDialogProps) {
    const query = useWorkShiftDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={workShiftDetailConfig}
        />
    );
}
