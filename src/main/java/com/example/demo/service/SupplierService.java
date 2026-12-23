package com.example.demo.service;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.Supplier;
import com.example.demo.repository.SupplierRepository;
import com.example.demo.service.iService.ISupplierService;
import com.example.demo.viewModel.supplierVM.SupplierFilter;

@Service
public class SupplierService extends BaseService<Supplier, SupplierFilter, SupplierRepository>
        implements ISupplierService {

    public SupplierService(SupplierRepository repository, CodeGenerator codeGenerator) {
        super(repository, codeGenerator);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.SUPPLIER;
    }

    @Override
    protected Specification<Supplier> buildCustomSpec(SupplierFilter filter) {
        Specification<Supplier> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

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
}
