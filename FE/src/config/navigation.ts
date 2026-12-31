import type { LucideIcon } from "lucide-react";

import {
    LayoutDashboard,
    ChartColumn,
    Monitor,
    ShoppingBag,
    ListOrdered,
    CreditCard,
    Coffee,
    Tags,
    BookOpen,
    Warehouse,
    Package,
    ArrowLeftRight,
    Truck,
    UsersRound,
    BriefcaseBusiness,
    Clock,
    CalendarDays,
    ClipboardCheck,
    Trophy,
    TriangleAlert,
    Wallet,
    ReceiptText,
    BadgeDollarSign,
    BellRing,
    UserRound,
    ShieldCheck,
    Bell,
    Settings,
    Folder,
    SquareFunction,
    Boxes,
} from "lucide-react";
import { hasPermission } from "@/features/role/helper/permission.utils";
import type { UserPermissionMap } from "@/types/api.types";

export interface NavigationItem {
    title: string;
    url: string;
    icon: LucideIcon;
    permission?: string;
}

export interface NavigationGroup {
    title: string;
    icon: LucideIcon;
    items: NavigationItem[];
}

export const navigation: NavigationGroup[] = [
    {
        title: "Tổng quan",
        icon: LayoutDashboard,
        items: [
            {
                title: "Dashboard",
                url: "/dashboard",
                icon: LayoutDashboard,
            },
            {
                title: "Báo cáo",
                url: "/reports",
                icon: ChartColumn,
            },
        ],
    },

    {
        title: "Bán hàng",
        icon: ShoppingBag,
        items: [
            {
                title: "Thu ngân",
                url: "/cashier",
                icon: Monitor,
                permission: "ORDER",
            },
            {
                title: "Đơn hàng",
                url: "/orders",
                icon: ShoppingBag,
                permission: "ORDER",
            },
            {
                title: "Chi tiết đơn hàng",
                url: "/order-items",
                icon: ListOrdered,
                permission: "ORDER_ITEM",
            },
            {
                title: "Thanh toán",
                url: "/payments",
                icon: CreditCard,
                permission: "PAYMENT",
            },
        ],
    },

    {
        title: "Sản phẩm & Công thức",
        icon: Coffee,
        items: [
            {
                title: "Sản phẩm",
                url: "/products",
                icon: Coffee,
                permission: "PRODUCT",
            },
            {
                title: "Danh mục",
                url: "/categories",
                icon: Tags,
                permission: "CATEGORY",
            },
            {
                title: "Đơn vị tính",
                url: "/units",
                icon: Boxes,
                permission: "UNIT"
            },
            {
                title: "Công thức pha chế",
                url: "/product-recipes",
                icon: BookOpen,
                permission: "PRODUCT_RECIPE",
            },
        ],
    },

    {
        title: "Kho & Nguyên liệu",
        icon: Warehouse,
        items: [
            {
                title: "Kho hàng",
                url: "/inventory",
                icon: Warehouse,
                permission: "INVENTORY_TRANSACTION",
            },
            {
                title: "Nguyên liệu",
                url: "/ingredients",
                icon: Package,
                permission: "INGREDIENT",
            },
            {
                title: "Giao dịch kho",
                url: "/inventory-transactions",
                icon: ArrowLeftRight,
                permission: "INVENTORY_TRANSACTION",
            },
            {
                title: "Nhà cung cấp",
                url: "/suppliers",
                icon: Truck,
                permission: "SUPPLIER",
            },
        ],
    },

    {
        title: "Quản lý nhân sự",
        icon: UsersRound,
        items: [
            {
                title: "Nhân viên",
                url: "/employees",
                icon: UsersRound,
                permission: "EMPLOYEE",
            },
            {
                title: "Chức vụ",
                url: "/positions",
                icon: BriefcaseBusiness,
                permission: "POSITION",
            },
            {
                title: "Ca làm việc",
                url: "/work-shifts",
                icon: Clock,
                permission: "WORK_SHIFT",
            },
            {
                title: "Lịch làm việc",
                url: "/employee-schedules",
                icon: CalendarDays,
                permission: "EMPLOYEE_SCHEDULE",
            },
            {
                title: "Chấm công",
                url: "/attendance-records",
                icon: ClipboardCheck,
                permission: "ATTENDANCE_RECORD",
            },
            {
                title: "Khen thưởng",
                url: "/employee-rewards",
                icon: Trophy,
                permission: "EMPLOYEE_REWARD",
            },
            {
                title: "Vi phạm",
                url: "/employee-violations",
                icon: TriangleAlert,
                permission: "EMPLOYEE_VIOLATION",
            },
            {
                title: "Bảng lương",
                url: "/payrolls",
                icon: Wallet,
                permission: "PAYROLL",
            },
            {
                title: "Chi tiết bảng lương",
                url: "/payroll-details",
                icon: ReceiptText,
                permission: "PAYROLL_DETAIL",
            },
            {
                title: "Cơ cấu lương",
                url: "/salary-structures",
                icon: BadgeDollarSign,
                permission: "SALARY_STRUCTURE",
            },
            {
                title: "Thông báo nhân viên",
                url: "/employee-notifications",
                icon: BellRing,
                permission: "EMPLOYEE_NOTIFICATION",
            },
        ],
    },

    {
        title: "Quản trị hệ thống",
        icon: Settings,
        items: [
            {
                title: "Người dùng",
                url: "/users",
                icon: UserRound,
                permission: "USER",
            },
            {
                title: "Vai trò",
                url: "/roles",
                icon: ShieldCheck,
                permission: "ROLE",
            },
            {
                title: "Thông báo",
                url: "/notifications",
                icon: Bell,
                permission: "NOTIFICATION",
            },
            {
                title: "Cài đặt",
                url: "/settings",
                icon: Settings,
            },
            {
                title: "SysFile",
                url: "/idx-sys-file-name",
                icon: Folder,
                permission: "SYS_FILE",
            },
            {
                title: "SysFunction",
                url: "/idx-sys-function-module",
                icon: SquareFunction,
                permission: "SYS_FUNCTION",
            },
            {
                title: "RoleFunctionPermission",
                url: "/uk-role-function-permission",
                icon: Folder,
            },
            {
                title: "SidebarFunctionMapping",
                url: "/sidebar-function-mappings",
                icon: Folder,
            },

        ],
    },
];

export function getVisibleNavigation(
    permissions?: UserPermissionMap | null
): NavigationGroup[] {
    if (!permissions) {
        return navigation;
    }

    return navigation
        .map((group) => ({
            ...group,
            items: group.items.filter(
                (item) =>
                    !item.permission ||
                    hasPermission(permissions, item.permission, "view")
            ),
        }))
        .filter((group) => group.items.length > 0);
}
