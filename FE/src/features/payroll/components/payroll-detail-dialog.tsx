import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { payrollDetailConfig } from "../configs/payroll-detail.config";
import { usePayrollDetail } from "../services/payroll.queries";

interface PayrollDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function PayrollDetailDialog({
    itemId,
    onClose,
}: PayrollDetailDialogProps) {
    const query = usePayrollDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={payrollDetailConfig}
        />
    );
}
