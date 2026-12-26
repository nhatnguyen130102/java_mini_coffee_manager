import { z } from "zod";

export const notificationSchema = z.object({
    title: z.string().trim().min(1, "Vui lòng nhập tiêu đề").max(200, "Tiêu đề tối đa 200 ký tự"),
    content: z.string().trim().min(1, "Vui lòng nhập nội dung"),
    type: z.string().trim().max(50, "Loại tối đa 50 ký tự"),
    referenceId: z.number().int(),
    publishedAt: z.string(),
    active: z.boolean(),
});

export type NotificationFormValues = z.infer<typeof notificationSchema>;
