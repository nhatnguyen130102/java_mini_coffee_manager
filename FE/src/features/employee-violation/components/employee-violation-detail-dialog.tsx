import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { employeeViolationDetailConfig } from "../configs/employee-violation-detail.config";
import { useEmployeeViolationDetail } from "../services/employee-violation.queries";

interface EmployeeViolationDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function EmployeeViolationDetailDialog({
    itemId,
    onClose,
}: EmployeeViolationDetailDialogProps) {
    const query = useEmployeeViolationDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={employeeViolationDetailConfig}
        />
    );
}
