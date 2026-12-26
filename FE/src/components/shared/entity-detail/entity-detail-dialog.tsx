import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import { EntityDetailSection } from "./entity-detail-section";
import { EntityDetailSkeleton } from "./entity-detail-skeleton";

import type {
    EntityDetailConfig,
} from "./entity-detail.types";

interface Props<T> {
    open: boolean;
    onClose: () => void;

    data?: T | null;

    isLoading?: boolean;
    isError?: boolean;

    error?: Error | null;

    onRetry?: () => void;

    config: EntityDetailConfig<T>;
}

export function EntityDetailDialog<T>({
    open,
    onClose,
    data,
    isLoading = false,
    isError = false,
    error,
    onRetry,
    config,
}: Props<T>) {
    return (
        <Dialog
            open={open}
            onOpenChange={(value) => {
                if (!value) onClose();
            }}
        >
            <DialogContent
                className="
                    flex max-h-[90vh] flex-col
                    gap-0 overflow-hidden p-0
                    sm:max-w-xl
                "
            >
                {/* Header */}
                <DialogHeader className="border-b px-6 py-5">
                    <DialogTitle>
                        {config.title}
                    </DialogTitle>

                    {config.description && (
                        <DialogDescription>
                            {config.description}
                        </DialogDescription>
                    )}
                </DialogHeader>

                {/* Content */}
                <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-6 py-5">
                    {isLoading && <EntityDetailSkeleton />}

                    {isError && (
                        <div className="space-y-3 py-8 text-center">
                            <p className="text-sm text-destructive">
                                {error?.message ??
                                    "Không thể tải dữ liệu."}
                            </p>

                            {onRetry && (
                                <Button
                                    variant="outline"
                                    onClick={onRetry}
                                >
                                    Thử lại
                                </Button>
                            )}
                        </div>
                    )}

                    {!isLoading && !isError && data && (
                        <>
                            {config.sections.map((section) => (
                                <EntityDetailSection
                                    key={section.title}
                                    section={section}
                                    record={data}
                                />
                            ))}
                        </>
                    )}
                </div>

                {/* Footer */}
                <DialogFooter className="shrink-0 border-t bg-muted/30 px-6 pt-5 pb-6">
                    <Button
                        variant="outline"
                        onClick={onClose}
                    >
                        Đóng
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}