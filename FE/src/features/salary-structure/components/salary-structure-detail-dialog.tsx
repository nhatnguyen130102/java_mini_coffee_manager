import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { salaryStructureDetailConfig } from "../configs/salary-structure-detail.config";
import { useSalaryStructureDetail } from "../services/salary-structure.queries";

interface SalaryStructureDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function SalaryStructureDetailDialog({
    itemId,
    onClose,
}: SalaryStructureDetailDialogProps) {
    const query = useSalaryStructureDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={salaryStructureDetailConfig}
        />
    );
}
