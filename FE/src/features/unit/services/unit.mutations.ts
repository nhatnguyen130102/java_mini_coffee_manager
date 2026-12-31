import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { UnitPayload } from "../types";
import { unitApi } from "./unit.api";
import { unitKeys } from "./unit.queries";

export function useCreateUnit() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: UnitPayload) => unitApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: unitKeys.lists() });
        },
    });
}

export function useUpdateUnit() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: UnitPayload;
        }) => unitApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: unitKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: unitKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteUnit() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            unitApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: unitKeys.lists() });
            void queryClient.removeQueries({
                queryKey: unitKeys.detail(variables.id),
            });
        },
    });
}
