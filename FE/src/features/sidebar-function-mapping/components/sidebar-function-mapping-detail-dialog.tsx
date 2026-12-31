import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { sidebarFunctionMappingDetailConfig } from "../configs/sidebar-function-mapping-detail.config";
import { useSidebarFunctionMappingDetail } from "../services/sidebar-function-mapping.queries";

interface SidebarFunctionMappingDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function SidebarFunctionMappingDetailDialog({
    itemId,
    onClose,
}: SidebarFunctionMappingDetailDialogProps) {
    const query = useSidebarFunctionMappingDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={sidebarFunctionMappingDetailConfig}
        />
    );
}
