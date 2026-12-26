import { z } from "zod";

export const supplierSchema = z.object({
    name: z.string().trim().min(1, "Vui lòng nhập tên").max(150, "Tên tối đa 150 ký tự"),
    contactName: z.string().trim().max(100, "Contact Name tối đa 100 ký tự"),
    phoneNumber: z.string().trim().max(20, "Số điện thoại tối đa 20 ký tự"),
    email: z.string().trim().max(100, "Email tối đa 100 ký tự"),
    address: z.string().trim().max(255, "Địa chỉ tối đa 255 ký tự"),
    taxCode: z.string().trim().max(30, "Tax Code tối đa 30 ký tự"),
    active: z.boolean(),
});

export type SupplierFormValues = z.infer<typeof supplierSchema>;
