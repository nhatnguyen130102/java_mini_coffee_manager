import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { SysFunctionPayload } from "../types";
import { sysFunctionApi } from "./sys-function.api";
import { sysFunctionKeys } from "./sys-function.queries";

export function useCreateSysFunction() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: SysFunctionPayload) => sysFunctionApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: sysFunctionKeys.lists() });
        },
    });
}

export function useUpdateSysFunction() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: SysFunctionPayload;
        }) => sysFunctionApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: sysFunctionKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: sysFunctionKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteSysFunction() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            sysFunctionApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: sysFunctionKeys.lists() });
            void queryClient.removeQueries({
                queryKey: sysFunctionKeys.detail(variables.id),
            });
        },
    });
}

export function useScanMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () => sysFunctionApi.scanApi(),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: sysFunctionKeys.lists(),
                refetchType: "active",
            });
        },
    });
}