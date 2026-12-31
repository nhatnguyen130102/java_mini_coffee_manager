package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.RoleFunctionPermission;
import com.example.demo.mapper.RoleFunctionPermissionMapper;
import com.example.demo.repository.RoleFunctionPermissionRepository;
import com.example.demo.service.iService.IRoleFunctionPermissionService;
import com.example.demo.viewModel.roleFunctionPermissionVM.RoleFunctionPermissionFilterVM;
import com.example.demo.viewModel.roleFunctionPermissionVM.RoleFunctionPermissionCreateVM;
import com.example.demo.viewModel.roleFunctionPermissionVM.RoleFunctionPermissionUpdateVM;
import com.example.demo.viewModel.roleFunctionPermissionVM.RoleFunctionPermissionResponseVM;

@Service
public class RoleFunctionPermissionService extends BaseService<
        RoleFunctionPermission, RoleFunctionPermissionFilterVM, RoleFunctionPermissionRepository,
        RoleFunctionPermissionCreateVM, RoleFunctionPermissionUpdateVM, RoleFunctionPermissionResponseVM>
        implements IRoleFunctionPermissionService {

    private final RoleFunctionPermissionMapper mapper;

    public RoleFunctionPermissionService(RoleFunctionPermissionRepository repository,
            CodeGenerator codeGenerator, RoleFunctionPermissionMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected RoleFunctionPermission toEntity(RoleFunctionPermissionCreateVM dto) {
        RoleFunctionPermission entity = mapper.toEntity(dto);
        // TODO: Resolve relation 'role' from dto.getRoleId() and assign it to entity.
        // TODO: Resolve relation 'sysFunction' from dto.getSysFunctionId() and assign it to entity.
        return entity;
    }

    @Override
    protected void updateEntity(RoleFunctionPermission existing, RoleFunctionPermissionUpdateVM dto) {
        mapper.updateEntity(dto, existing);
        // TODO: If dto.getRoleId() != null, load Role and assign it to existing.setRole(...).
        // TODO: If dto.getSysFunctionId() != null, load SysFunction and assign it to existing.setSysFunction(...).
    }

    @Override
    protected RoleFunctionPermissionResponseVM toResponse(RoleFunctionPermission entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.ROLE_FUNCTION_PERMISSION;
    }

    @Override
    protected Specification<RoleFunctionPermission> buildCustomSpec(RoleFunctionPermissionFilterVM filter) {
        Specification<RoleFunctionPermission> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getRoleId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("role").get("id"), filter.getRoleId()));
        }

        if (filter.getSysFunctionId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("sysFunction").get("id"), filter.getSysFunctionId()));
        }
        return spec;
    }

    @Override
    protected void beforeCreate(RoleFunctionPermission entity) {
        super.beforeCreate(entity);

    }

    @Override
    protected void beforeUpdate(RoleFunctionPermission existing, RoleFunctionPermissionUpdateVM dto) {

    }


}
