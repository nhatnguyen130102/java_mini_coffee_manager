package com.example.demo.service;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.Role;
import com.example.demo.repository.RoleRepository;
import com.example.demo.service.iService.IRoleService;
import com.example.demo.viewModel.roleVM.RoleFilter;

@Service
public class RoleService extends BaseService<Role, RoleFilter, RoleRepository>
        implements IRoleService {

    public RoleService(RoleRepository repository, CodeGenerator codeGenerator) {
        super(repository, codeGenerator);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.ROLE;
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByName(String name) {
        return name != null && repository.existsByNameIgnoreCase(name.trim());
    }

    @Override
    protected Specification<Role> buildCustomSpec(RoleFilter filter) {
        Specification<Role> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

        if (filter.getName() != null && !filter.getName().isBlank()) {
            String like = "%" + filter.getName().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("name")), like));
        }

        if (filter.getDescription() != null && !filter.getDescription().isBlank()) {
            String like = "%" + filter.getDescription().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("description")), like));
        }

        return spec;
    }

    @Override
    protected void beforeCreate(Role entity) {
        super.beforeCreate(entity);
        if (existsByName(entity.getName())) {
            throw new IllegalArgumentException("Role đã tồn tại với name: " + entity.getName());
        }
    }
}
