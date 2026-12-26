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
} from "lucide-react";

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
            },
            {
                title: "Đơn hàng",
                url: "/orders",
                icon: ShoppingBag,
            },
            {
                title: "Chi tiết đơn hàng",
                url: "/order-items",
                icon: ListOrdered,
            },
            {
                title: "Thanh toán",
                url: "/payments",
                icon: CreditCard,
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
            },
            {
                title: "Danh mục",
                url: "/categories",
                icon: Tags,
            },
            {
                title: "Công thức pha chế",
                url: "/product-recipes",
                icon: BookOpen,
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
            },
            {
                title: "Nguyên liệu",
                url: "/ingredients",
                icon: Package,
            },
            {
                title: "Giao dịch kho",
                url: "/inventory-transactions",
                icon: ArrowLeftRight,
            },
            {
                title: "Nhà cung cấp",
                url: "/suppliers",
                icon: Truck,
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
            },
            {
                title: "Chức vụ",
                url: "/positions",
                icon: BriefcaseBusiness,
            },
            {
                title: "Ca làm việc",
                url: "/work-shifts",
                icon: Clock,
            },
            {
                title: "Lịch làm việc",
                url: "/employee-schedules",
                icon: CalendarDays,
            },
            {
                title: "Chấm công",
                url: "/attendance-records",
                icon: ClipboardCheck,
            },
            {
                title: "Khen thưởng",
                url: "/employee-rewards",
                icon: Trophy,
            },
            {
                title: "Vi phạm",
                url: "/employee-violations",
                icon: TriangleAlert,
            },
            {
                title: "Bảng lương",
                url: "/payrolls",
                icon: Wallet,
            },
            {
                title: "Chi tiết bảng lương",
                url: "/payroll-details",
                icon: ReceiptText,
            },
            {
                title: "Cơ cấu lương",
                url: "/salary-structures",
                icon: BadgeDollarSign,
            },
            {
                title: "Thông báo nhân viên",
                url: "/employee-notifications",
                icon: BellRing,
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
            },
            {
                title: "Vai trò",
                url: "/roles",
                icon: ShieldCheck,
            },
            {
                title: "Thông báo",
                url: "/notifications",
                icon: Bell,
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
            },
            {
                title: "SysFunction",
                url: "/idx-sys-function-module",
                icon: SquareFunction,
            },
        ],
    },
];

export function getVisibleNavigation(
    permissions?: string[]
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
                    permissions.includes(item.permission)
            ),
        }))
        .filter((group) => group.items.length > 0);
}