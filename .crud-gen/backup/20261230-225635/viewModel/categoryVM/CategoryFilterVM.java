package com.example.demo.viewModel.categoryVM;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CategoryFilterVM extends BaseFilterVM {
    private String name;
    private String description;
    private Long parentId;
}
