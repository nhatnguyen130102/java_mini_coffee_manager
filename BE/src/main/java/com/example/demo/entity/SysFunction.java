package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "sys_function", indexes = {
        @Index(name = "idx_sys_function_module", columnList = "module"),
        @Index(name = "idx_sys_function_permission", columnList = "permission")
}, uniqueConstraints = {
        @UniqueConstraint(name = "uk_sys_function_api", columnNames = { "api_path", "http_method" })
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SysFunction extends BaseEntity {

    @Column(name = "name", nullable = false, length = 150)
    private String name;

    @Column(name = "description", length = 500)
    private String description;

    @Column(name = "api_path", nullable = false, length = 255)
    private String apiPath;

    @Column(name = "http_method", nullable = false, length = 10)
    private String httpMethod;

    @Column(name = "module", length = 100)
    private String module;

    @Column(name = "permission", length = 150)
    private String permission;

    @Builder.Default
    @Column(name = "public_api", nullable = false)
    private Boolean publicApi = false;

    @Column(name = "controller_name", length = 150)
    private String controllerName;

    @Column(name = "method_name", length = 150)
    private String methodName;
}