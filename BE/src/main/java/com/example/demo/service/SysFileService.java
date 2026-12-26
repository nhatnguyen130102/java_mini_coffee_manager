package com.example.demo.service;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.SysFile;
import com.example.demo.repository.SysFileRepository;
import com.example.demo.service.iService.ISysFileService;
import com.example.demo.viewModel.sysFileVM.SysFileFilter;

@Service
public class SysFileService extends BaseService<SysFile, SysFileFilter, SysFileRepository>
        implements ISysFileService {

    public SysFileService(SysFileRepository repository, CodeGenerator codeGenerator) {
        super(repository, codeGenerator);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.SYS_FILE;
    }

    @Override
    protected Specification<SysFile> buildCustomSpec(SysFileFilter filter) {
        Specification<SysFile> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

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
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("fileSize"), filter.getMinFileSize()));
        }

        if (filter.getMaxFileSize() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("fileSize"), filter.getMaxFileSize()));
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
}
