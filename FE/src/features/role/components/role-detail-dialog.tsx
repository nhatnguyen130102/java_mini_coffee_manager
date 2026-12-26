import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { roleDetailConfig } from "../configs/role-detail.config";
import { useRoleDetail } from "../services/role.queries";

interface RoleDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function RoleDetailDialog({
    itemId,
    onClose,
}: RoleDetailDialogProps) {
    const query = useRoleDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={roleDetailConfig}
        />
    );
}
