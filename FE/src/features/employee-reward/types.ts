export interface EntityRef {
    id: number;
    code?: string | null;
    name?: string | null;
}

export interface EmployeeReward {
    id: number;
    code?: string | null;
    employee?: EntityRef | null;
    rewardDate: string;
    rewardType: string;
    rewardAmount?: number | null;
    description?: string | null;
    status: string;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface EmployeeRewardPayload {
    employee?: { id: number } | null; // TODO: bổ sung chọn quan hệ
    rewardDate: string;
    rewardType: string;
    rewardAmount?: number | null;
    description?: string | null;
    status: string;
    active?: boolean;
}

export type EmployeeRewardSearchField = "rewardType" | "description" | "status";

export type EmployeeRewardActiveFilter = "all" | "true" | "false";

export interface EmployeeRewardQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    rewardType?: string;
    description?: string;
    status?: string;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
