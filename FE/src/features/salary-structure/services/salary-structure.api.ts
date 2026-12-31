import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    SalaryStructure,
    SalaryStructurePayload,
    SalaryStructureQueryParams,
} from "../types";

const BASE_PATH = "/salary-structures";
const DEFAULT_SALARY_STRUCTURE_QUERY: SalaryStructureQueryParams = { page: 1, pageSize: 100 };

export const salaryStructureApi = {
    getAll: (params: SalaryStructureQueryParams = DEFAULT_SALARY_STRUCTURE_QUERY): Promise<PageResult<SalaryStructure>> =>
        http.page<SalaryStructure>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<SalaryStructure> =>
        http.get<SalaryStructure>(`${BASE_PATH}/${id}`),

    create: (payload: SalaryStructurePayload): Promise<SalaryStructure> =>
        http.post<SalaryStructure, SalaryStructurePayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: SalaryStructurePayload): Promise<SalaryStructure> =>
        http.put<SalaryStructure, SalaryStructurePayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
