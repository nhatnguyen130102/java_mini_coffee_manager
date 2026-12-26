import { z } from "zod";

export const employeeNotificationSchema = z.object({
    isRead: z.boolean(),
    readAt: z.string(),
    active: z.boolean(),
});

export type EmployeeNotificationFormValues = z.infer<typeof employeeNotificationSchema>;
