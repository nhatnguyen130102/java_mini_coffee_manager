import { z } from "zod";

export const sysFunctionSchema = z.object({
    name: z.string().trim().min(1, "Vui lòng nhập tên").max(150, "Tên tối đa 150 ký tự"),
    description: z.string().trim().max(500, "Mô tả tối đa 500 ký tự"),
    apiPath: z.string().trim().min(1, "Vui lòng nhập api path").max(255, "Api Path tối đa 255 ký tự"),
    httpMethod: z.string().trim().min(1, "Vui lòng nhập http method").max(10, "Http Method tối đa 10 ký tự"),
    module: z.string().trim().max(100, "Module tối đa 100 ký tự"),
    permission: z.string().trim().max(150, "Permission tối đa 150 ký tự"),
    publicApi: z.boolean(),
    controllerName: z.string().trim().max(150, "Controller Name tối đa 150 ký tự"),
    methodName: z.string().trim().max(150, "Method Name tối đa 150 ký tự"),
    active: z.boolean(),
});

export type SysFunctionFormValues = z.infer<typeof sysFunctionSchema>;
