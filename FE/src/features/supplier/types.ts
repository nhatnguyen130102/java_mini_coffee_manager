export interface Supplier {
    id: number;
    code?: string | null;
    name: string;
    contactName?: string | null;
    phoneNumber?: string | null;
    email?: string | null;
    address?: string | null;
    taxCode?: string | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface SupplierPayload {
    name: string;
    contactName?: string | null;
    phoneNumber?: string | null;
    email?: string | null;
    address?: string | null;
    taxCode?: string | null;
    active?: boolean;
}

export type SupplierSearchField = "name" | "contactName" | "phoneNumber" | "email" | "address" | "taxCode";

export type SupplierActiveFilter = "all" | "true" | "false";

export interface SupplierQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    name?: string;
    contactName?: string;
    phoneNumber?: string;
    email?: string;
    address?: string;
    taxCode?: string;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
