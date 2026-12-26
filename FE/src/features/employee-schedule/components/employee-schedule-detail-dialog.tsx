import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { employeeScheduleDetailConfig } from "../configs/employee-schedule-detail.config";
import { useEmployeeScheduleDetail } from "../services/employee-schedule.queries";

interface EmployeeScheduleDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function EmployeeScheduleDetailDialog({
    itemId,
    onClose,
}: EmployeeScheduleDetailDialogProps) {
    const query = useEmployeeScheduleDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={employeeScheduleDetailConfig}
        />
    );
}
