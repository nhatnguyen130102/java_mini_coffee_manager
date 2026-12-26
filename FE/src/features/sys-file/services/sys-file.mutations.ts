import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { SysFilePayload } from "../types";
import { sysFileApi } from "./sys-file.api";
import { sysFileKeys } from "./sys-file.queries";

export function useCreateSysFile() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: SysFilePayload) => sysFileApi.create(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: sysFileKeys.lists() });
        },
    });
}

export function useUpdateSysFile() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number;
            payload: SysFilePayload;
        }) => sysFileApi.update(id, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: sysFileKeys.lists() });
            void queryClient.invalidateQueries({
                queryKey: sysFileKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteSysFile() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, soft = false }: { id: number; soft?: boolean }) =>
            sysFileApi.delete(id, soft),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: sysFileKeys.lists() });
            void queryClient.removeQueries({
                queryKey: sysFileKeys.detail(variables.id),
            });
        },
    });
}
