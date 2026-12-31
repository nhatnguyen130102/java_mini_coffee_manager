import { http } from "@/lib/http";
import type { FunctionMapping } from "../types";

const BASE_PATH = "/sidebar-function-mappings";

export const functionMappingApi = {
    getAll: (): Promise<FunctionMapping[]> =>
        http.get<FunctionMapping[]>(`${BASE_PATH}/grouped`),

    save: (mapping: FunctionMapping): Promise<FunctionMapping> =>
        http.put<FunctionMapping, FunctionMapping>(`${BASE_PATH}/save`, mapping),
};
