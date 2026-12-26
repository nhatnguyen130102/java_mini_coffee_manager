import { Skeleton } from "@/components/ui/skeleton";

export function EntityDetailSkeleton() {
    return (
        <div className="space-y-6">
            {[1, 2].map((section) => (
                <div key={section} className="space-y-3">
                    <Skeleton className="h-5 w-40" />

                    <div className="space-y-3 rounded-xl border p-4">
                        {[1, 2, 3].map((row) => (
                            <Skeleton
                                key={row}
                                className="h-8 w-full"
                            />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}