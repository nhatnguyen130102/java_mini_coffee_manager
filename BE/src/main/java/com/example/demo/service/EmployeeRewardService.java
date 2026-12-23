package com.example.demo.service;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.EmployeeReward;
import com.example.demo.repository.EmployeeRewardRepository;
import com.example.demo.service.iService.IEmployeeRewardService;
import com.example.demo.viewModel.employeeRewardVM.EmployeeRewardFilter;

@Service
public class EmployeeRewardService extends BaseService<EmployeeReward, EmployeeRewardFilter, EmployeeRewardRepository>
        implements IEmployeeRewardService {

    public EmployeeRewardService(EmployeeRewardRepository repository, CodeGenerator codeGenerator) {
        super(repository, codeGenerator);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.EMPLOYEE_REWARD;
    }

    @Override
    protected Specification<EmployeeReward> buildCustomSpec(EmployeeRewardFilter filter) {
        Specification<EmployeeReward> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

        if (filter.getEmployeeId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("employee").get("id"), filter.getEmployeeId()));
        }

        if (filter.getRewardDateFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("rewardDate"), filter.getRewardDateFrom()));
        }

        if (filter.getRewardDateTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("rewardDate"), filter.getRewardDateTo()));
        }

        if (filter.getRewardType() != null && !filter.getRewardType().isBlank()) {
            String like = "%" + filter.getRewardType().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("rewardType")), like));
        }

        if (filter.getMinRewardAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("rewardAmount"), filter.getMinRewardAmount()));
        }

        if (filter.getMaxRewardAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("rewardAmount"), filter.getMaxRewardAmount()));
        }

        if (filter.getDescription() != null && !filter.getDescription().isBlank()) {
            String like = "%" + filter.getDescription().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("description")), like));
        }

        if (filter.getStatus() != null && !filter.getStatus().isBlank()) {
            String like = "%" + filter.getStatus().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("status")), like));
        }

        return spec;
    }
}
