import { http } from "@/lib/http";
import type {
    Role,
} from "../types";

export const rolesApi = {
    getAll: async (): Promise<Role[]> => {
        const data = await http.get<Role[]>("/roles/getAll", {
            params: { page: 1, pageSize: 100 },
        });
        return data;
    },

    getById: async (id: number): Promise<Role> => {
        const data = await http.get<Role>(`/roles/${id}`);
        return data;
    },

    // create: async (payload: CreateRolePayload): Promise<Role> => {
    //     const data = await http.post<Role>(
    //         "/roles/create",
    //         payload
    //     );

    //     return data;
    // },

    // update: async (
    //     id: number,
    //     payload: UpdateRolePayload
    // ): Promise<Role> => {
    //     const data = await http.put<Role>(
    //         `/roles/${id}`,
    //         payload
    //     );

    //     return data;
    // },

    delete: async (id: number): Promise<void> => {
        await http.delete(`/roles/${id}`);
    },
};