import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { categoryDetailConfig } from "../configs/category-detail.config";
import { useCategoryDetail } from "../services/category.queries";

interface CategoryDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function CategoryDetailDialog({
    itemId,
    onClose,
}: CategoryDetailDialogProps) {
    const query = useCategoryDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={categoryDetailConfig}
        />
    );
}
