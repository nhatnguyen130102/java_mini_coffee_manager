import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { paymentDetailConfig } from "../configs/payment-detail.config";
import { usePaymentDetail } from "../services/payment.queries";

interface PaymentDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function PaymentDetailDialog({
    itemId,
    onClose,
}: PaymentDetailDialogProps) {
    const query = usePaymentDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={paymentDetailConfig}
        />
    );
}
