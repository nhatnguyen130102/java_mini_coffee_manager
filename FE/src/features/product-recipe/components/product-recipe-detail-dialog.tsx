import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { productRecipeDetailConfig } from "../configs/product-recipe-detail.config";
import { useProductRecipeDetail } from "../services/product-recipe.queries";

interface ProductRecipeDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function ProductRecipeDetailDialog({
    itemId,
    onClose,
}: ProductRecipeDetailDialogProps) {
    const query = useProductRecipeDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={productRecipeDetailConfig}
        />
    );
}
