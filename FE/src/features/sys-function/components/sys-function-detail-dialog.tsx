import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { sysFunctionDetailConfig } from "../configs/sys-function-detail.config";
import { useSysFunctionDetail } from "../services/sys-function.queries";

interface SysFunctionDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function SysFunctionDetailDialog({
    itemId,
    onClose,
}: SysFunctionDetailDialogProps) {
    const query = useSysFunctionDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={sysFunctionDetailConfig}
        />
    );
}
