import { Loader2, Scan } from "lucide-react";
import { toast } from "@/lib/toast";

import { Button } from "@/components/ui/button";
import { useScanMutation } from "../services/sys-function.mutations";

export function SysFunctionScanAPI() {
    const scanMutation = useScanMutation();

    const handleScan = () => {
        scanMutation.mutate(undefined, {
            onSuccess: (total) => {
                toast.success(
                    `Quét API thành công! Tổng số: ${total}`
                );
            },

            onError: (error: Error) => {
                toast.error(
                    error.message || "Không thể quét danh sách API."
                );
            },
        });
    };

    return (
        <Button
            type="button"
            variant="outline"
            onClick={handleScan}
            disabled={scanMutation.isPending}
        >
            {scanMutation.isPending ? (
                <Loader2 className="mr-2 size-4 animate-spin" />
            ) : (
                <Scan className="mr-2 size-4" />
            )}

            {scanMutation.isPending
                ? "Đang quét API..."
                : "Quét toàn bộ API"}
        </Button>
    );
}