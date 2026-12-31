import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { SidebarFunctionMappingPayload } from "../types";
import { sidebarFunctionMappingApi } from "./sidebar-function-mapping.api";
import { sidebarFunctionMappingKeys } from "./sidebar-function-mapping.queries";

export function useCreateSidebarFunctionMapping() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: SidebarFunctionMappingPayload) => sidebarFunctionMappingApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: sidebarFunctionMappingKeys.lists() });
        },
    });
}

export function useUpdateSidebarFunctionMapping() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: SidebarFunctionMappingPayload;
        }) => sidebarFunctionMappingApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: sidebarFunctionMappingKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: sidebarFunctionMappingKeys.detail(variables.id),
            });
        },
    });
}

export function useDelete() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            sidebarFunctionMappingApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: sidebarFunctionMappingKeys.lists() });
            void queryClient.removeQueries({
                queryKey: sidebarFunctionMappingKeys.detail(variables.id),
            });
        },
    });
}
