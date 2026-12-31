import { cleanQueryParams, http } from "@/lib/http";
import type { PageResult } from "@/types/api.types";
import type {
    Notification,
    NotificationPayload,
    NotificationQueryParams,
} from "../types";

const BASE_PATH = "/notifications";
const DEFAULT_NOTIFICATION_QUERY: NotificationQueryParams = { page: 1, pageSize: 100 };

export const notificationApi = {
    getAll: (params: NotificationQueryParams = DEFAULT_NOTIFICATION_QUERY): Promise<PageResult<Notification>> =>
        http.page<Notification>(`${BASE_PATH}/getAll`, {
            params: cleanQueryParams(params),
        }),

    getById: (id: number): Promise<Notification> =>
        http.get<Notification>(`${BASE_PATH}/${id}`),

    create: (payload: NotificationPayload): Promise<Notification> =>
        http.post<Notification, NotificationPayload>(`${BASE_PATH}/create`, payload),

    update: (id: number, payload: NotificationPayload): Promise<Notification> =>
        http.put<Notification, NotificationPayload>(`${BASE_PATH}/${id}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${BASE_PATH}/${id}`, {
            params: { soft },
        }),
};
