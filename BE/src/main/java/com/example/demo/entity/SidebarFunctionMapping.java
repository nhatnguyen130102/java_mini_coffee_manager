package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "sidebar_function_mapping", uniqueConstraints = {
        @UniqueConstraint(name = "uk_sidebar_fn_mapping", columnNames = { "sidebar_code", "action", "sys_function_id" })
}, indexes = {
        @Index(name = "idx_sidebar_fn_code", columnList = "sidebar_code"),
        @Index(name = "idx_sidebar_fn_sys_fn", columnList = "sys_function_id")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SidebarFunctionMapping extends BaseEntity {

    @Column(name = "sidebar_code", nullable = false, length = 100)
    private String sidebarCode;

    @Column(name = "action", nullable = false, length = 30)
    private String action; // hoặc @Enumerated(EnumType.STRING) PermissionAction action

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "sys_function_id", nullable = false)
    private SysFunction sysFunction;
}