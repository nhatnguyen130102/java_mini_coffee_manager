import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { employeeDetailConfig } from "../configs/employee-detail.config";
import { useEmployeeDetail } from "../services/employee.queries";

interface EmployeeDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function EmployeeDetailDialog({
    itemId,
    onClose,
}: EmployeeDetailDialogProps) {
    const query = useEmployeeDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={employeeDetailConfig}
        />
    );
}
