import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { payrollDetailDetailConfig } from "../configs/payroll-detail-detail.config";
import { usePayrollDetailDetail } from "../services/payroll-detail.queries";

interface PayrollDetailDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function PayrollDetailDetailDialog({
    itemId,
    onClose,
}: PayrollDetailDetailDialogProps) {
    const query = usePayrollDetailDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={payrollDetailDetailConfig}
        />
    );
}
