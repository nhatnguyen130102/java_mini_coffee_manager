import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { employeeRewardDetailConfig } from "../configs/employee-reward-detail.config";
import { useEmployeeRewardDetail } from "../services/employee-reward.queries";

interface EmployeeRewardDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function EmployeeRewardDetailDialog({
    itemId,
    onClose,
}: EmployeeRewardDetailDialogProps) {
    const query = useEmployeeRewardDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={employeeRewardDetailConfig}
        />
    );
}
