import { z } from "zod";

export const sysFileSchema = z.object({
    fileName: z.string().trim().min(1, "Vui lòng nhập file name").max(255, "File Name tối đa 255 ký tự"),
    storedName: z.string().trim().min(1, "Vui lòng nhập stored name").max(255, "Stored Name tối đa 255 ký tự"),
    filePath: z.string().trim().min(1, "Vui lòng nhập file path").max(1000, "File Path tối đa 1000 ký tự"),
    fileType: z.string().trim().max(50, "File Type tối đa 50 ký tự"),
    mimeType: z.string().trim().max(100, "Mime Type tối đa 100 ký tự"),
    fileSize: z.number().int(),
    extension: z.string().trim().max(20, "Extension tối đa 20 ký tự"),
    description: z.string().trim().max(500, "Mô tả tối đa 500 ký tự"),
    active: z.boolean(),
});

export type SysFileFormValues = z.infer<typeof sysFileSchema>;
