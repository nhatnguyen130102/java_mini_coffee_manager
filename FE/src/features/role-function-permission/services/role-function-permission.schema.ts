import { z } from "zod";

export const roleFunctionPermissionSchema = z.object({
    active: z.boolean(),
});

export type RoleFunctionPermissionFormValues = z.infer<typeof roleFunctionPermissionSchema>;
