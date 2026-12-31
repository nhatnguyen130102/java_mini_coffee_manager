import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { roleFunctionPermissionDetailConfig } from "../configs/role-function-permission-detail.config";
import { useRoleFunctionPermissionDetail } from "../services/role-function-permission.queries";

interface RoleFunctionPermissionDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function RoleFunctionPermissionDetailDialog({
    itemId,
    onClose,
}: RoleFunctionPermissionDetailDialogProps) {
    const query = useRoleFunctionPermissionDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={roleFunctionPermissionDetailConfig}
        />
    );
}
