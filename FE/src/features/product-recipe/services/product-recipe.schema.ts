import { z } from "zod";

export const productRecipeSchema = z.object({
    quantityRequired: z.number().nonnegative("Quantity Required không hợp lệ"),
    unit: z.string().trim().max(30, "Đơn vị tối đa 30 ký tự"),
    active: z.boolean(),
});

export type ProductRecipeFormValues = z.infer<typeof productRecipeSchema>;
