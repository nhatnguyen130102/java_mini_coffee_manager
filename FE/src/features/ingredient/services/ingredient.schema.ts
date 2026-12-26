import { z } from "zod";

export const ingredientSchema = z.object({
    name: z.string().trim().min(1, "Vui lòng nhập tên").max(150, "Tên tối đa 150 ký tự"),
    unit: z.string().trim().min(1, "Vui lòng nhập đơn vị").max(30, "Đơn vị tối đa 30 ký tự"),
    stockQuantity: z.number().nonnegative("Stock Quantity không hợp lệ"),
    minStockLevel: z.number(),
    unitCost: z.number(),
    active: z.boolean(),
});

export type IngredientFormValues = z.infer<typeof ingredientSchema>;
