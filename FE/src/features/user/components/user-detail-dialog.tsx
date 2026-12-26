import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";

import { useUserDetail } from "../services/users.queries";
import { userDetailConfig } from "../configs/user-detail.config";


interface Props {
    userId: number | null;
    onClose: () => void;
}

export function UserDetailDialog({
    userId,
    onClose,
}: Props) {
    const query = useUserDetail(userId);

    return (
        <EntityDetailDialog
            open={userId !== null}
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