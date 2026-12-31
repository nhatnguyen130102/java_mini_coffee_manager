package com.example.demo.config;

import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.annotation.Order;
import org.springframework.jdbc.core.JdbcTemplate;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Configuration
@Order(0)
@RequiredArgsConstructor
public class SequenceInitializer implements CommandLineRunner {

    private static final List<String> CODE_SEQUENCES = List.of(
            "seq_roles_code",
            "seq_users_code",
            "seq_employees_code",
            "seq_positions_code",
            "seq_categories_code",
            "seq_suppliers_code",
            "seq_products_code",
            "seq_ingredients_code",
            "seq_product_recipes_code",
            "seq_inventory_transactions_code",
            "seq_orders_code",
            "seq_order_items_code",
            "seq_payments_code",
            "seq_work_shifts_code",
            "seq_employee_schedules_code",
            "seq_attendance_records_code",
            "seq_salary_structures_code",
            "seq_payrolls_code",
            "seq_payroll_details_code",
            "seq_employee_violations_code",
            "seq_employee_rewards_code",
            "seq_notifications_code",
            "seq_employee_notifications_code",
            "seq_sys_files_code",
            "seq_sys_functions_code",
            "seq_sidebar_functions_code");

    private final JdbcTemplate jdbcTemplate;

    @Override
    public void run(String... args) {
        for (String seq : CODE_SEQUENCES) {
            jdbcTemplate.execute("CREATE SEQUENCE IF NOT EXISTS " + seq + " START 1 INCREMENT 1");
        }
        log.info("Ensured {} PostgreSQL code sequences exist.", CODE_SEQUENCES.size());
    }
}