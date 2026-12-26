import { z } from "zod";

export const employeeRewardSchema = z.object({
    rewardDate: z.string().min(1, "Vui lòng chọn reward date"),
    rewardType: z.string().trim().min(1, "Vui lòng nhập reward type").max(100, "Reward Type tối đa 100 ký tự"),
    rewardAmount: z.number(),
    description: z.string().trim().max(500, "Mô tả tối đa 500 ký tự"),
    status: z.string().trim().min(1, "Vui lòng nhập trạng thái").max(30, "Trạng thái tối đa 30 ký tự"),
    active: z.boolean(),
});

export type EmployeeRewardFormValues = z.infer<typeof employeeRewardSchema>;
