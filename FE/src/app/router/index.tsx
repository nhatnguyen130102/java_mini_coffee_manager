import { createBrowserRouter, Navigate } from "react-router";

import { MainLayout } from "@/app/layouts/main-layout";
import { AuthLayout } from "@/app/layouts/auth-layout";
import { CashierLayout } from "@/app/layouts/cashier-layout";
import ProtectedRoute, { GuestRoute } from "@/components/protected-route";

import DashboardPage from "@/features/dashboard/pages/dashboard-page";
import CashierPage from "@/features/cashier/pages/cashier-page";
import LoginPage from "@/features/auth/pages/login-page";
import RegisterPage from "@/features/auth/pages/register-page";
import UserPage from "@/features/user/pages/user-page";

import AttendanceRecordPage from "@/features/attendance-record/pages/attendance-record-page";
import CategoryPage from "@/features/category/pages/category-page";
import EmployeePage from "@/features/employee/pages/employee-page";
import EmployeeNotificationPage from "@/features/employee-notification/pages/employee-notification-page";
import EmployeeRewardPage from "@/features/employee-reward/pages/employee-reward-page";
import EmployeeSchedulePage from "@/features/employee-schedule/pages/employee-schedule-page";
import EmployeeViolationPage from "@/features/employee-violation/pages/employee-violation-page";
import IngredientPage from "@/features/ingredient/pages/ingredient-page";
import InventoryTransactionPage from "@/features/inventory-transaction/pages/inventory-transaction-page";
import NotificationPage from "@/features/notification/pages/notification-page";
import OrderPage from "@/features/order/pages/order-page";
import OrderItemPage from "@/features/order-item/pages/order-item-page";
import PaymentPage from "@/features/payment/pages/payment-page";
import PayrollPage from "@/features/payroll/pages/payroll-page";
import PayrollDetailPage from "@/features/payroll-detail/pages/payroll-detail-page";
import PositionPage from "@/features/position/pages/position-page";
import ProductPage from "@/features/product/pages/product-page";
import ProductRecipePage from "@/features/product-recipe/pages/product-recipe-page";
import SalaryStructurePage from "@/features/salary-structure/pages/salary-structure-page";
import SupplierPage from "@/features/supplier/pages/supplier-page";
import WorkShiftPage from "@/features/work-shift/pages/work-shift-page";
import SysFilePage from "@/features/sys-file/pages/sys-file-page";
import SysFunctionPage from "@/features/sys-function/pages/sys-function-page";
import MainPage from "@/features/role/pages/main-page";
import RolePage from "@/features/role/pages/role-page";
import RoleFunctionPermissionPage from "@/features/role-function-permission/pages/role-function-permission-page";
import SidebarFunctionMappingPage from "@/features/sidebar-function-mapping/pages/sidebar-function-mapping-page";
import UnitPage from "@/features/unit/pages/unit-page";
import ProfilePage from "@/features/profile/pages/profile-page";
function PlaceholderPage() {
    return <div>Trang đang được phát triển</div>;
}

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Navigate to="/dashboard" replace />,
    },

    {
        element: <GuestRoute />,
        children: [
            {
                element: <AuthLayout />,
                children: [
                    {
                        path: "/login",
                        element: <LoginPage />,
                    },
                    {
                        path: "/register",
                        element: <RegisterPage />,
                    },
                ],
            },
        ],
    },

    {
        element: <ProtectedRoute />,
        children: [
            {
                element: <MainLayout />,
                children: [
                    {
                        path: "/dashboard",
                        element: <DashboardPage />,
                    },
                    {
                        path: "/profile",
                        element: <ProfilePage />,
                    },
                    {
                        path: "/products",
                        element: <ProductPage />,
                    },
                    {
                        path: "/orders",
                        element: <OrderPage />,
                    },
                    {
                        path: "/inventory",
                        element: <PlaceholderPage />,
                    },
                    {
                        path: "/reports",
                        element: <PlaceholderPage />,
                    },
                    {
                        path: "/settings",
                        element: <PlaceholderPage />,
                    },
                    {
                        path: "/users",
                        element: <UserPage />,
                    },
                    {
                        path: "/roles",
                        element: <MainPage />,
                    },
                    {
                        path: "/attendance-records",
                        element: <AttendanceRecordPage />,
                    },
                    {
                        path: "/categories",
                        element: <CategoryPage />,
                    },
                    {
                        path: "/employees",
                        element: <EmployeePage />,
                    },
                    {
                        path: "/employee-notifications",
                        element: <EmployeeNotificationPage />,
                    },
                    {
                        path: "/employee-rewards",
                        element: <EmployeeRewardPage />,
                    },
                    {
                        path: "/employee-schedules",
                        element: <EmployeeSchedulePage />,
                    },
                    {
                        path: "/employee-violations",
                        element: <EmployeeViolationPage />,
                    },
                    {
                        path: "/ingredients",
                        element: <IngredientPage />,
                    },
                    {
                        path: "/inventory-transactions",
                        element: <InventoryTransactionPage />,
                    },
                    {
                        path: "/notifications",
                        element: <NotificationPage />,
                    },
                    {
                        path: "/order-items",
                        element: <OrderItemPage />,
                    },
                    {
                        path: "/payments",
                        element: <PaymentPage />,
                    },
                    {
                        path: "/payrolls",
                        element: <PayrollPage />,
                    },
                    {
                        path: "/payroll-details",
                        element: <PayrollDetailPage />,
                    },
                    {
                        path: "/positions",
                        element: <PositionPage />,
                    },
                    {
                        path: "/product-recipes",
                        element: <ProductRecipePage />,
                    },
                    {
                        path: "/salary-structures",
                        element: <SalaryStructurePage />,
                    },
                    {
                        path: "/suppliers",
                        element: <SupplierPage />,
                    },
                    {
                        path: "/work-shifts",
                        element: <WorkShiftPage />,
                    },
                    {
                        path: "/idx-sys-file-name",
                        element: <SysFilePage />,
                    },
                    {
                        path: "/idx-sys-function-module",
                        element: <SysFunctionPage />,
                    },
                    {
                        path: "/uk-role-function-permission",
                        element: <RoleFunctionPermissionPage />,
                    },
                    {
                        path: "/sidebar-function-mappings",
                        element: <SidebarFunctionMappingPage />,
                    },
                    {
                        path: "/units",
                        element: <UnitPage />,
                    },
                ],
            },

            {
                element: <CashierLayout />,
                children: [
                    {
                        path: "/cashier",
                        element: <CashierPage />,
                    },
                ],
            },

            {
                path: "*",
                element: <div className="p-6">404 - Không tìm thấy trang</div>,
            },
        ],
    },
]);