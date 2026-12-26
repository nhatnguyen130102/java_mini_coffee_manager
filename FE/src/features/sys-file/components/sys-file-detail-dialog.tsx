import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { sysFileDetailConfig } from "../configs/sys-file-detail.config";
import { useSysFileDetail } from "../services/sys-file.queries";

interface SysFileDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function SysFileDetailDialog({
    itemId,
    onClose,
}: SysFileDetailDialogProps) {
    const query = useSysFileDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={sysFileDetailConfig}
        />
    );
}
