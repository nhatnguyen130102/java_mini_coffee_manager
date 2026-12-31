package com.example.demo.viewModel.categoryVM;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CategoryCreateVM {
    private String name;
    private String description;
    private Long parentId;
}
