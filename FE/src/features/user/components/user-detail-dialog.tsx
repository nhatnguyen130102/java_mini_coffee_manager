import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { userDetailConfig } from "../configs/user-detail.config";
import { useUserDetail } from "../services/user.queries";

interface UserDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function UserDetailDialog({
    itemId,
    onClose,
}: UserDetailDialogProps) {
    const query = useUserDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={userDetailConfig}
        />
    );
}
