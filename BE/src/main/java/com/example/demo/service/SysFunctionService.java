package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.SysFunction;
import com.example.demo.mapper.SysFunctionMapper;
import com.example.demo.repository.SysFunctionRepository;
import com.example.demo.service.iService.ISysFunctionService;
import com.example.demo.viewModel.sysFunctionVM.SysFunctionFilterVM;
import com.example.demo.viewModel.sysFunctionVM.SysFunctionCreateVM;
import com.example.demo.viewModel.sysFunctionVM.SysFunctionUpdateVM;
import com.example.demo.viewModel.sysFunctionVM.SysFunctionResponseVM;

@Service
public class SysFunctionService extends BaseService<
        SysFunction, SysFunctionFilterVM, SysFunctionRepository,
        SysFunctionCreateVM, SysFunctionUpdateVM, SysFunctionResponseVM>
        implements ISysFunctionService {

    private final SysFunctionMapper mapper;

    public SysFunctionService(SysFunctionRepository repository,
            CodeGenerator codeGenerator, SysFunctionMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected SysFunction toEntity(SysFunctionCreateVM dto) {
        SysFunction entity = mapper.toEntity(dto);

        return entity;
    }

    @Override
    protected void updateEntity(SysFunction existing, SysFunctionUpdateVM dto) {
        mapper.updateEntity(dto, existing);

    }

    @Override
    protected SysFunctionResponseVM toResponse(SysFunction entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.SYS_FUNCTION;
    }

    @Override
    protected Specification<SysFunction> buildCustomSpec(SysFunctionFilterVM filter) {
        Specification<SysFunction> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getName() != null && !filter.getName().isBlank()) {
            String like = "%" + filter.getName().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("name")), like));
        }

        if (filter.getDescription() != null && !filter.getDescription().isBlank()) {
            String like = "%" + filter.getDescription().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("description")), like));
        }

        if (filter.getApiPath() != null && !filter.getApiPath().isBlank()) {
            String like = "%" + filter.getApiPath().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("apiPath")), like));
        }

        if (filter.getHttpMethod() != null && !filter.getHttpMethod().isBlank()) {
            String like = "%" + filter.getHttpMethod().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("httpMethod")), like));
        }

        if (filter.getModule() != null && !filter.getModule().isBlank()) {
            String like = "%" + filter.getModule().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("module")), like));
        }

        if (filter.getPermission() != null && !filter.getPermission().isBlank()) {
            String like = "%" + filter.getPermission().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("permission")), like));
        }

        if (filter.getPublicApi() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("publicApi"), filter.getPublicApi()));
        }

        if (filter.getControllerName() != null && !filter.getControllerName().isBlank()) {
            String like = "%" + filter.getControllerName().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("controllerName")), like));
        }

        if (filter.getMethodName() != null && !filter.getMethodName().isBlank()) {
            String like = "%" + filter.getMethodName().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("methodName")), like));
        }
        return spec;
    }

    @Override
    protected void beforeCreate(SysFunction entity) {
        super.beforeCreate(entity);

    }

    @Override
    protected void beforeUpdate(SysFunction existing, SysFunctionUpdateVM dto) {

    }


}
