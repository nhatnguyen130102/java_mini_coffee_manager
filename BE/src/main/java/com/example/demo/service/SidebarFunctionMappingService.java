package com.example.demo.service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.SidebarFunctionMapping;
import com.example.demo.entity.SysFunction;
import com.example.demo.mapper.SidebarFunctionMappingMapper;
import com.example.demo.repository.SidebarFunctionMappingRepository;
import com.example.demo.repository.SysFunctionRepository;
import com.example.demo.service.iService.ISidebarFunctionMappingService;
import com.example.demo.viewModel.sidebarFunctionMappingVM.SidebarFunctionMappingFilterVM;
import com.example.demo.viewModel.sidebarFunctionMappingVM.FunctionMappingDTO;
import com.example.demo.viewModel.sidebarFunctionMappingVM.SidebarFunctionMappingCreateVM;
import com.example.demo.viewModel.sidebarFunctionMappingVM.SidebarFunctionMappingUpdateVM;

import jakarta.persistence.EntityNotFoundException;

import com.example.demo.viewModel.sidebarFunctionMappingVM.SidebarFunctionMappingResponseVM;

@Service
public class SidebarFunctionMappingService extends
        BaseService<SidebarFunctionMapping, SidebarFunctionMappingFilterVM, SidebarFunctionMappingRepository, SidebarFunctionMappingCreateVM, SidebarFunctionMappingUpdateVM, SidebarFunctionMappingResponseVM>
        implements ISidebarFunctionMappingService {

    private final SidebarFunctionMappingMapper mapper;
    private final SysFunctionRepository sysFunctionRepository;

    public SidebarFunctionMappingService(
            SidebarFunctionMappingRepository repository,
            CodeGenerator codeGenerator,
            SidebarFunctionMappingMapper mapper,
            SysFunctionRepository sysFunctionRepository) {

        super(repository, codeGenerator);

        this.mapper = mapper;
        this.sysFunctionRepository = sysFunctionRepository;
    }

    @Override
    protected SidebarFunctionMapping toEntity(SidebarFunctionMappingCreateVM dto) {
        SidebarFunctionMapping entity = mapper.toEntity(dto);
        // TODO: Resolve relation 'sysFunction' from dto.getSysFunctionId() and assign
        // it to entity.
        return entity;
    }

    @Override
    protected void updateEntity(SidebarFunctionMapping existing, SidebarFunctionMappingUpdateVM dto) {
        mapper.updateEntity(dto, existing);
        // TODO: If dto.getSysFunctionId() != null, load SysFunction and assign it to
        // existing.setSysFunction(...).
    }

    @Override
    protected SidebarFunctionMappingResponseVM toResponse(SidebarFunctionMapping entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.SIDEBAR_FUNCTION_MAPPING;
    }

    @Override
    protected Specification<SidebarFunctionMapping> buildCustomSpec(SidebarFunctionMappingFilterVM filter) {
        Specification<SidebarFunctionMapping> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null)
            return spec;

        if (filter.getSidebarCode() != null && !filter.getSidebarCode().isBlank()) {
            String like = "%" + filter.getSidebarCode().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("sidebarCode")), like));
        }

        if (filter.getAction() != null && !filter.getAction().isBlank()) {
            String like = "%" + filter.getAction().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("action")), like));
        }

        if (filter.getSysFunctionId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("sysFunction").get("id"), filter.getSysFunctionId()));
        }
        return spec;
    }

    @Override
    protected void beforeCreate(SidebarFunctionMapping entity) {
        super.beforeCreate(entity);

    }

    @Override
    protected void beforeUpdate(SidebarFunctionMapping existing, SidebarFunctionMappingUpdateVM dto) {

    }

    @Override
    @Transactional(readOnly = true)
    public List<FunctionMappingDTO> getAllGrouped() {

        List<SidebarFunctionMapping> mappings = repository.findAllActiveWithFunction();

        Map<String, FunctionMappingDTO> grouped = new LinkedHashMap<>();

        for (SidebarFunctionMapping mapping : mappings) {

            String normalizedAction = mapping.getAction()
                    .trim()
                    .toLowerCase(Locale.ROOT);

            String key = mapping.getSidebarCode()
                    + ":" + normalizedAction;

            FunctionMappingDTO dto = grouped.computeIfAbsent(
                    key,
                    k -> new FunctionMappingDTO(
                            mapping.getSidebarCode(),
                            normalizedAction,
                            new ArrayList<>()));

            if (mapping.getSysFunction() != null
                    && mapping.getSysFunction().getId() != null) {

                dto.getFunctionIds().add(
                        mapping.getSysFunction().getId());
            }
        }

        return new ArrayList<>(grouped.values());
    }

    @Override
    @Transactional
    public FunctionMappingDTO saveMappings(FunctionMappingDTO request) {

        String sidebarCode = request.getSidebarCode().trim();

        String normalizedActionUpper = request.getAction()
                .trim()
                .toUpperCase(Locale.ROOT);

        String normalizedActionLower = normalizedActionUpper.toLowerCase(Locale.ROOT);

        // Xóa các mapping cũ
        repository.deleteBySidebarCodeAndAction(
                sidebarCode,
                normalizedActionUpper);

        repository.flush();

        // Loại bỏ ID trùng lặp
        Set<Long> distinctIds = new LinkedHashSet<>();

        if (request.getFunctionIds() != null) {

            for (Long id : request.getFunctionIds()) {

                if (id != null) {
                    distinctIds.add(id);
                }
            }
        }

        // Không có function nào thì trả về danh sách rỗng
        if (distinctIds.isEmpty()) {

            return new FunctionMappingDTO(
                    sidebarCode,
                    normalizedActionLower,
                    List.of());
        }

        // Tìm SysFunction
        Map<Long, SysFunction> functionsById = sysFunctionRepository.findAllById(distinctIds)
                .stream()
                .collect(Collectors.toMap(
                        SysFunction::getId,
                        fn -> fn));

        // Kiểm tra ID không tồn tại
        if (functionsById.size() != distinctIds.size()) {

            List<Long> missingIds = distinctIds.stream()
                    .filter(id -> !functionsById.containsKey(id))
                    .toList();

            throw new EntityNotFoundException(
                    "Không tìm thấy SysFunction với id: "
                            + missingIds);
        }

        // Tạo các mapping mới
        List<SidebarFunctionMapping> toSave = new ArrayList<>(distinctIds.size());

        for (Long fnId : distinctIds) {

            SidebarFunctionMapping entity = SidebarFunctionMapping.builder()
                    .sidebarCode(sidebarCode)
                    .action(normalizedActionUpper)
                    .sysFunction(functionsById.get(fnId))
                    .build();

            entity.setActive(true);

            // Giữ logic BaseService
            beforeCreate(entity);

            toSave.add(entity);
        }

        // Lưu vào database
        repository.saveAll(toSave);

        return new FunctionMappingDTO(
                sidebarCode,
                normalizedActionLower,
                new ArrayList<>(distinctIds));
    }
}
