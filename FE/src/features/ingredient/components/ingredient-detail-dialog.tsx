import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { ingredientDetailConfig } from "../configs/ingredient-detail.config";
import { useIngredientDetail } from "../services/ingredient.queries";

interface IngredientDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function IngredientDetailDialog({
    itemId,
    onClose,
}: IngredientDetailDialogProps) {
    const query = useIngredientDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={ingredientDetailConfig}
        />
    );
}
