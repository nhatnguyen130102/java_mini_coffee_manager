export interface SysFile {
    id: number;
    code?: string | null;
    fileName: string;
    storedName: string;
    filePath: string;
    fileType?: string | null;
    mimeType?: string | null;
    fileSize?: number | null;
    extension?: string | null;
    description?: string | null;
    active: boolean;
    createdAt?: string | null;
    createdBy?: string | null;
    updatedAt?: string | null;
    updatedBy?: string | null;
}

export interface SysFilePayload {
    fileName: string;
    storedName: string;
    filePath: string;
    fileType?: string | null;
    mimeType?: string | null;
    fileSize?: number | null;
    extension?: string | null;
    description?: string | null;
    active?: boolean;
}

export type SysFileSearchField = "fileName" | "storedName" | "filePath" | "fileType" | "mimeType" | "extension" | "description";

export type SysFileActiveFilter = "all" | "true" | "false";

export interface SysFileQueryParams {
    page: number;
    pageSize: number;
    code?: string;
    active?: boolean;
    fileName?: string;
    storedName?: string;
    filePath?: string;
    fileType?: string;
    mimeType?: string;
    extension?: string;
    description?: string;
    sortBy?: string;
    sortDir?: "asc" | "desc";
}
