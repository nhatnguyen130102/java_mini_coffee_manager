package com.example.demo.viewModel.categoryVM;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CategoryUpdateVM {
    private String name;
    private String description;
    private Long parentId;
}
