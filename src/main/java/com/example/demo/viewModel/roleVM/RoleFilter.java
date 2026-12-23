package com.example.demo.viewModel.roleVM;

import com.example.demo.viewModel.BaseFilterVM;

import lombok.*;

@Data
@NoArgsConstructor
@EqualsAndHashCode(callSuper = true)
public class RoleFilter extends BaseFilterVM {
    private String name;
    private String description;
}