import { z } from "zod";

export const productSchema = z.object({
    name: z.string().trim().min(1, "Vui lòng nhập tên").max(150, "Tên tối đa 150 ký tự"),
    price: z.number().nonnegative("Giá bán không hợp lệ"),
    costPrice: z.number(),
    unit: z.string().trim().max(30, "Đơn vị tối đa 30 ký tự"),
    imageUrl: z.string().trim().max(500, "Hình ảnh tối đa 500 ký tự"),
    description: z.string().trim().max(500, "Mô tả tối đa 500 ký tự"),
    isAvailable: z.boolean(),
    active: z.boolean(),
});

export type ProductFormValues = z.infer<typeof productSchema>;
