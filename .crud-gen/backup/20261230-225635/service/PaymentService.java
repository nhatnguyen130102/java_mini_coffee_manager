package com.example.demo.service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.Payment;
import com.example.demo.mapper.PaymentMapper;
import com.example.demo.repository.PaymentRepository;
import com.example.demo.service.iService.IPaymentService;
import com.example.demo.viewModel.paymentVM.PaymentFilterVM;
import com.example.demo.viewModel.paymentVM.PaymentCreateVM;
import com.example.demo.viewModel.paymentVM.PaymentUpdateVM;
import com.example.demo.viewModel.paymentVM.PaymentResponseVM;

@Service
public class PaymentService extends BaseService<
        Payment, PaymentFilterVM, PaymentRepository,
        PaymentCreateVM, PaymentUpdateVM, PaymentResponseVM>
        implements IPaymentService {

    private final PaymentMapper mapper;

    public PaymentService(PaymentRepository repository,
            CodeGenerator codeGenerator, PaymentMapper mapper) {
        super(repository, codeGenerator);
        this.mapper = mapper;
    }

    @Override
    protected Payment toEntity(PaymentCreateVM dto) {
        Payment entity = mapper.toEntity(dto);
        // TODO: Resolve relation 'order' from dto.getOrderId() and assign it to entity.
        return entity;
    }

    @Override
    protected void updateEntity(Payment existing, PaymentUpdateVM dto) {
        mapper.updateEntity(dto, existing);
        // TODO: If dto.getOrderId() != null, load Order and assign it to existing.setOrder(...).
    }

    @Override
    protected PaymentResponseVM toResponse(Payment entity) {
        return mapper.toResponse(entity);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.PAYMENT;
    }

    @Override
    protected Specification<Payment> buildCustomSpec(PaymentFilterVM filter) {
        Specification<Payment> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) return spec;

        if (filter.getOrderId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("order").get("id"), filter.getOrderId()));
        }

        if (filter.getPaymentMethod() != null && !filter.getPaymentMethod().isBlank()) {
            String like = "%" + filter.getPaymentMethod().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("paymentMethod")), like));
        }

        if (filter.getMinAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("amount"), filter.getMinAmount()));
        }

        if (filter.getMaxAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("amount"), filter.getMaxAmount()));
        }

        if (filter.getPaidAtFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("paidAt"), filter.getPaidAtFrom()));
        }

        if (filter.getPaidAtTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("paidAt"), filter.getPaidAtTo()));
        }

        if (filter.getTransactionRef() != null && !filter.getTransactionRef().isBlank()) {
            String like = "%" + filter.getTransactionRef().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("transactionRef")), like));
        }

        if (filter.getStatus() != null && !filter.getStatus().isBlank()) {
            String like = "%" + filter.getStatus().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("status")), like));
        }
        return spec;
    }

    @Override
    protected void beforeCreate(Payment entity) {
        super.beforeCreate(entity);

    }

    @Override
    protected void beforeUpdate(Payment existing, PaymentUpdateVM dto) {

    }


}
