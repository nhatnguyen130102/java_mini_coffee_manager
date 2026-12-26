import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { employeeNotificationDetailConfig } from "../configs/employee-notification-detail.config";
import { useEmployeeNotificationDetail } from "../services/employee-notification.queries";

interface EmployeeNotificationDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function EmployeeNotificationDetailDialog({
    itemId,
    onClose,
}: EmployeeNotificationDetailDialogProps) {
    const query = useEmployeeNotificationDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={employeeNotificationDetailConfig}
        />
    );
}
