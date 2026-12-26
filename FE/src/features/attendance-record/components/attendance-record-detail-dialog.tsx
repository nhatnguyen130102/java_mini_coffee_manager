import { EntityDetailDialog } from "@/components/shared/entity-detail/entity-detail-dialog";
import { attendanceRecordDetailConfig } from "../configs/attendance-record-detail.config";
import { useAttendanceRecordDetail } from "../services/attendance-record.queries";

interface AttendanceRecordDetailDialogProps {
    itemId: number | null;
    onClose: () => void;
}

export function AttendanceRecordDetailDialog({
    itemId,
    onClose,
}: AttendanceRecordDetailDialogProps) {
    const query = useAttendanceRecordDetail(itemId);

    return (
        <EntityDetailDialog
            open={itemId !== null}
            onClose={onClose}
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            config={attendanceRecordDetailConfig}
        />
    );
}
