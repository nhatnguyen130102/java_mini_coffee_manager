import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { notificationDetailConfig } from "../configs/notification-detail.config";
import { useNotificationDetail } from "../services/notification.queries";

interface NotificationDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function NotificationDetailDialog({
    itemId,
    onClose,
}: NotificationDetailDialogProps) {
    const query = useNotificationDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={notificationDetailConfig}
        />
    );
}
