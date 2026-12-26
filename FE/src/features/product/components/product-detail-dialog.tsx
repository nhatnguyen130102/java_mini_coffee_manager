import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { productDetailConfig } from "../configs/product-detail.config";
import { useProductDetail } from "../services/product.queries";

interface ProductDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function ProductDetailDialog({
    itemId,
    onClose,
}: ProductDetailDialogProps) {
    const query = useProductDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={productDetailConfig}
        />
    );
}
