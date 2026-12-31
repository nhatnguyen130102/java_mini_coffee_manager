
package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "role_function_permission", uniqueConstraints = {
        @UniqueConstraint(name = "uk_role_function_permission", columnNames = { "role_id", "sys_function_id" })
}, indexes = {
        @Index(name = "idx_rfp_role", columnList = "role_id"),
        @Index(name = "idx_rfp_function", columnList = "sys_function_id")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RoleFunctionPermission extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "role_id", nullable = false)
    private Role role;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "sys_function_id", nullable = false)
    private SysFunction sysFunction;
}
