export { default as SalaryStructurePage } from "./pages/salary-structure-page";
export { salaryStructureApi } from "./services/salary-structure.api";
export {
    salaryStructureKeys,
    useSalaryStructures,
    useSalaryStructureDetail,
} from "./services/salary-structure.queries";
export {
    useCreateSalaryStructure,
    useUpdateSalaryStructure,
    useDeleteSalaryStructure,
} from "./services/salary-structure.mutations";
export type {
    SalaryStructure,
    SalaryStructurePayload,
    SalaryStructureQueryParams,
    SalaryStructureSearchField,
    SalaryStructureActiveFilter,
} from "./types";
