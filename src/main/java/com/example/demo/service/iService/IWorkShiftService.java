package com.example.demo.service.iService;

import com.example.demo.entity.WorkShift;
import com.example.demo.viewModel.workShiftVM.WorkShiftFilter;

public interface IWorkShiftService extends IService<WorkShift, WorkShiftFilter, Long> {
    boolean existsByName(String name);
}
