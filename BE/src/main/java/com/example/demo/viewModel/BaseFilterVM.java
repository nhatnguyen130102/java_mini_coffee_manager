package com.example.demo.viewModel;

import java.time.LocalDateTime;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BaseFilterVM {
    private String code;
    private Long id;
    private Boolean active;
    private LocalDateTime createdAtFrom;
    private LocalDateTime createdAtTo;
    private String createdBy;
    private LocalDateTime updatedAtFrom;
    private LocalDateTime updatedAtTo;
    private String updatedBy;
    private String sortBy;
    private String sortDir;
}
