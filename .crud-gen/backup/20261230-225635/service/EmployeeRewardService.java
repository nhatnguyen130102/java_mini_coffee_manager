package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.EmployeeReward;
import com.example.demo.mapper.EmployeeRewardMapper;
import com.example.demo.repository.EmployeeRewardRepository;
import com.example.demo.service.iService.IEmployeeRewardService;
import com.example.demo.viewModel.employeeRewardVM.EmployeeRewardFilterVM;
import com.example.demo.viewModel.employeeRewardVM.EmployeeRewardCreateVM;
import com.example.demo.viewModel.employeeRewardVM.EmployeeRewardUpdateVM;
import com.example.demo.viewModel.employeeRewardVM.EmployeeRewardResponseVM;

@Service
public class EmployeeRewardService extends BaseService<
        EmployeeReward, EmployeeRewardFilterVM, EmployeeRewardRepository,
        EmployeeRewardCreateVM, EmployeeRewardUpdateVM, EmployeeRewardResponseVM>
        implements IEmployeeRewardService {

    private final EmployeeRewardMapper mapper;

    public EmployeeRewardService(EmployeeRewardRepository repository,
            CodeGenerator codeGenerator, EmployeeRewardMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected EmployeeReward toEntity(EmployeeRewardCreateVM dto) {
        EmployeeReward entity = mapper.toEntity(dto);
        // TODO: Resolve relation 'employee' from dto.getEmployeeId() and assign it to entity.
        return entity;
    }

    @Override
    protected void updateEntity(EmployeeReward existing, EmployeeRewardUpdateVM dto) {
        mapper.updateEntity(dto, existing);
        // TODO: If dto.getEmployeeId() != null, load Employee and assign it to existing.setEmployee(...).
    }

    @Override
    protected EmployeeRewardResponseVM toResponse(EmployeeReward entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.EMPLOYEE_REWARD;
    }

    @Override
    protected Specification<EmployeeReward> buildCustomSpec(EmployeeRewardFilterVM filter) {
        Specification<EmployeeReward> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getEmployeeId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("employee").get("id"), filter.getEmployeeId()));
        }

        if (filter.getRewardDateFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("rewardDate"), filter.getRewardDateFrom()));
        }

        if (filter.getRewardDateTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("rewardDate"), filter.getRewardDateTo()));
        }

        if (filter.getRewardType() != null && !filter.getRewardType().isBlank()) {
            String like = "%" + filter.getRewardType().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("rewardType")), like));
        }

        if (filter.getMinRewardAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("rewardAmount"), filter.getMinRewardAmount()));
        }

        if (filter.getMaxRewardAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("rewardAmount"), filter.getMaxRewardAmount()));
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

    @Override
    protected void beforeCreate(EmployeeReward entity) {
        super.beforeCreate(entity);

    }

    @Override
    protected void beforeUpdate(EmployeeReward existing, EmployeeRewardUpdateVM dto) {

    }


}
