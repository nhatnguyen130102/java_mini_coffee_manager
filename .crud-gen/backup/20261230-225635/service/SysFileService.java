package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.SysFile;
import com.example.demo.mapper.SysFileMapper;
import com.example.demo.repository.SysFileRepository;
import com.example.demo.service.iService.ISysFileService;
import com.example.demo.viewModel.sysFileVM.SysFileFilterVM;
import com.example.demo.viewModel.sysFileVM.SysFileCreateVM;
import com.example.demo.viewModel.sysFileVM.SysFileUpdateVM;
import com.example.demo.viewModel.sysFileVM.SysFileResponseVM;

@Service
public class SysFileService extends BaseService<
        SysFile, SysFileFilterVM, SysFileRepository,
        SysFileCreateVM, SysFileUpdateVM, SysFileResponseVM>
        implements ISysFileService {

    private final SysFileMapper mapper;

    public SysFileService(SysFileRepository repository,
            CodeGenerator codeGenerator, SysFileMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected SysFile toEntity(SysFileCreateVM dto) {
        SysFile entity = mapper.toEntity(dto);

        return entity;
    }

    @Override
    protected void updateEntity(SysFile existing, SysFileUpdateVM dto) {
        mapper.updateEntity(dto, existing);

    }

    @Override
    protected SysFileResponseVM toResponse(SysFile entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.SYS_FILE;
    }

    @Override
    protected Specification<SysFile> buildCustomSpec(SysFileFilterVM filter) {
        Specification<SysFile> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getFileName() != null && !filter.getFileName().isBlank()) {
            String like = "%" + filter.getFileName().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("fileName")), like));
        }

        if (filter.getStoredName() != null && !filter.getStoredName().isBlank()) {
            String like = "%" + filter.getStoredName().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("storedName")), like));
        }

        if (filter.getFilePath() != null && !filter.getFilePath().isBlank()) {
            String like = "%" + filter.getFilePath().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("filePath")), like));
        }

        if (filter.getFileType() != null && !filter.getFileType().isBlank()) {
            String like = "%" + filter.getFileType().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("fileType")), like));
        }

        if (filter.getMimeType() != null && !filter.getMimeType().isBlank()) {
            String like = "%" + filter.getMimeType().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("mimeType")), like));
        }

        if (filter.getMinFileSize() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("fileSize"), filter.getMinFileSize()));
        }

        if (filter.getMaxFileSize() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("fileSize"), filter.getMaxFileSize()));
        }

        if (filter.getExtension() != null && !filter.getExtension().isBlank()) {
            String like = "%" + filter.getExtension().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("extension")), like));
        }

        if (filter.getDescription() != null && !filter.getDescription().isBlank()) {
            String like = "%" + filter.getDescription().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("description")), like));
        }
        return spec;
    }

    @Override
    protected void beforeCreate(SysFile entity) {
        super.beforeCreate(entity);

    }

    @Override
    protected void beforeUpdate(SysFile existing, SysFileUpdateVM dto) {

    }


}
