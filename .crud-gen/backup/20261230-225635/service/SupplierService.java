package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.Supplier;
import com.example.demo.mapper.SupplierMapper;
import com.example.demo.repository.SupplierRepository;
import com.example.demo.service.iService.ISupplierService;
import com.example.demo.viewModel.supplierVM.SupplierFilterVM;
import com.example.demo.viewModel.supplierVM.SupplierCreateVM;
import com.example.demo.viewModel.supplierVM.SupplierUpdateVM;
import com.example.demo.viewModel.supplierVM.SupplierResponseVM;

@Service
public class SupplierService extends BaseService<
        Supplier, SupplierFilterVM, SupplierRepository,
        SupplierCreateVM, SupplierUpdateVM, SupplierResponseVM>
        implements ISupplierService {

    private final SupplierMapper mapper;

    public SupplierService(SupplierRepository repository,
            CodeGenerator codeGenerator, SupplierMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected Supplier toEntity(SupplierCreateVM dto) {
        Supplier entity = mapper.toEntity(dto);

        return entity;
    }

    @Override
    protected void updateEntity(Supplier existing, SupplierUpdateVM dto) {
        mapper.updateEntity(dto, existing);

    }

    @Override
    protected SupplierResponseVM toResponse(Supplier entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.SUPPLIER;
    }

    @Override
    protected Specification<Supplier> buildCustomSpec(SupplierFilterVM filter) {
        Specification<Supplier> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getName() != null && !filter.getName().isBlank()) {
            String like = "%" + filter.getName().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("name")), like));
        }

        if (filter.getContactName() != null && !filter.getContactName().isBlank()) {
            String like = "%" + filter.getContactName().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("contactName")), like));
        }

        if (filter.getPhoneNumber() != null && !filter.getPhoneNumber().isBlank()) {
            String like = "%" + filter.getPhoneNumber().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("phoneNumber")), like));
        }

        if (filter.getEmail() != null && !filter.getEmail().isBlank()) {
            String like = "%" + filter.getEmail().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("email")), like));
        }

        if (filter.getAddress() != null && !filter.getAddress().isBlank()) {
            String like = "%" + filter.getAddress().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("address")), like));
        }

        if (filter.getTaxCode() != null && !filter.getTaxCode().isBlank()) {
            String like = "%" + filter.getTaxCode().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("taxCode")), like));
        }
        return spec;
    }

    @Override
    protected void beforeCreate(Supplier entity) {
        super.beforeCreate(entity);

    }

    @Override
    protected void beforeUpdate(Supplier existing, SupplierUpdateVM dto) {

    }


}
