package com.example.demo.common.constants;

public enum CodeType {

    // Thêm table thì thêm data ở đây
    ROLE("seq_roles_code", "ROLE"),
    USER("seq_users_code", "USER"),
    EMPLOYEE("seq_employees_code", "EMP"),
    POSITION("seq_positions_code", "POS"),
    CATEGORY("seq_categories_code", "CAT"),
    SUPPLIER("seq_suppliers_code", "SUP"),
    PRODUCT("seq_products_code", "PRD"),
    INGREDIENT("seq_ingredients_code", "ING"),
    PRODUCT_RECIPE("seq_product_recipes_code", "RCP"),
    INVENTORY_TRANSACTION("seq_inventory_transactions_code", "INV"),
    ORDER("seq_orders_code", "ORD"),
    ORDER_ITEM("seq_order_items_code", "ITM"),
    PAYMENT("seq_payments_code", "PAY"),
    WORK_SHIFT("seq_work_shifts_code", "SHF"),
    EMPLOYEE_SCHEDULE("seq_employee_schedules_code", "SCH"),
    ATTENDANCE_RECORD("seq_attendance_records_code", "ATT"),
    SALARY_STRUCTURE("seq_salary_structures_code", "SAL"),
    PAYROLL("seq_payrolls_code", "PRL"),
    PAYROLL_DETAIL("seq_payroll_details_code", "PRDTL"),
    EMPLOYEE_VIOLATION("seq_employee_violations_code", "VIO"),
    EMPLOYEE_REWARD("seq_employee_rewards_code", "RWD"),
    NOTIFICATION("seq_notifications_code", "NTF"),
    EMPLOYEE_NOTIFICATION("seq_employee_notifications_code", "ENTF"),
    SYS_FILE("seq_sys_files_code", "SFL"),
    SYS_FUNCTION("seq_sys_functions_code", "SFN"),
    SIDEBAR_FUNCTION_MAPPING("seq_sidebar_functions_code", "SFM"),
    ROLE_FUNCTION_PERMISSION("seq_role_functions_permission_code", "RFP"),
    UNIT("seq_roles_code", "UNIT");

    private final String sequenceName;
    private final String prefix;

    CodeType(String sequenceName, String prefix) {
        this.sequenceName = sequenceName;
        this.prefix = prefix;
    }

    public String getSequenceName() {
        return sequenceName;
    }

    public String getPrefix() {
        return prefix;
    }
}