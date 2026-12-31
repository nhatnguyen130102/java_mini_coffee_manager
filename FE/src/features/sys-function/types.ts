export interface SysFunction {
    id: number;
    code?: string | null;
    name: string;
    description?: string | null;
    apiPath: string;
    httpMethod: string;
    module?: string | null;
    permission?: string | null;
    publicApi: boolean;
    controllerName?: string | null;
    methodName?: string | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface SysFunctionPayload {
    name: string;
    description?: string | null;
    apiPath: string;
    httpMethod: string;
    module?: string | null;
    permission?: string | null;
    publicApi: boolean;
    controllerName?: string | null;
    methodName?: string | null;
    active?: boolean;
}

export type SysFunctionSearchField = "name" | "description" | "apiPath" | "httpMethod" | "module" | "permission";

export type SysFunctionActiveFilter = "all" | "true" | "false";

export interface SysFunctionQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    name?: string;
    description?: string;
    apiPath?: string;
    httpMethod?: string;
    module?: string;
    permission?: string;
    publicApi?: boolean;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
