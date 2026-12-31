import { z } from "zod";

export const sidebarFunctionMappingSchema = z.object({
    sidebarCode: z.string().trim().min(1, "Vui lòng nhập sidebar code").max(100, "Sidebar Code tối đa 100 ký tự"),
    action: z.string().trim().min(1, "Vui lòng nhập action").max(30, "Action tối đa 30 ký tự"),
    active: z.boolean(),
});

export type SidebarFunctionMappingFormValues = z.infer<typeof sidebarFunctionMappingSchema>;
