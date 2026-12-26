export { default as RolePage } from "./pages/role-page";
export { roleApi } from "./services/role.api";
export {
    roleKeys,
    useRoles,
    useRoleDetail,
} from "./services/role.queries";
export {
    useCreateRole,
    useUpdateRole,
    useDeleteRole,
} from "./services/role.mutations";
export type {
    Role,
    RolePayload,
    RoleQueryParams,
    RoleSearchField,
    RoleActiveFilter,
} from "./types";
