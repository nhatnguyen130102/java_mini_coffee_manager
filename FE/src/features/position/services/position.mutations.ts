import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { PositionPayload } from "../types";
import { positionApi } from "./position.api";
import { positionKeys } from "./position.queries";

export function useCreatePosition() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: PositionPayload) => positionApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: positionKeys.lists() });
        },
    });
}

export function useUpdatePosition() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: PositionPayload;
        }) => positionApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: positionKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: positionKeys.detail(variables.id),
            });
        },
    });
}

export function useDeletePosition() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            positionApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: positionKeys.lists() });
            void queryClient.removeQueries({
                queryKey: positionKeys.detail(variables.id),
            });
        },
    });
}
