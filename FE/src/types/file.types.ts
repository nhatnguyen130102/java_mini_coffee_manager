export interface SysFileDto {
    id: number | string;
    fileName: string;
    storedName: string;
    filePath: string;
    fileType?: string | null;
    mimeType?: string | null;
    fileSize?: number | null;
    extension?: string | null;
    description?: string | null;
    /** URL public/presigned để render ảnh khi edit */
    url?: string;
}

export interface ImageUploadValue {
    /** File mới (đã crop/rotate nếu có chỉnh sửa) để gửi FormData */
    file: File | null;
    /** Metadata file hiện tại trên BE (khi edit và chưa đổi ảnh) */
    existingFile: SysFileDto | null;
    /** Đánh dấu user đã xóa ảnh hiện tại */
    removed?: boolean;
}

export interface MultiImageUploadValue {
    files: File[];
    existingFiles: SysFileDto[];
    removedFileIds: number[];
}