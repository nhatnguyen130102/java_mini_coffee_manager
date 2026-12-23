package com.example.demo.service;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.Payment;
import com.example.demo.repository.PaymentRepository;
import com.example.demo.service.iService.IPaymentService;
import com.example.demo.viewModel.paymentVM.PaymentFilter;

@Service
public class PaymentService extends BaseService<Payment, PaymentFilter, PaymentRepository>
        implements IPaymentService {

    public PaymentService(PaymentRepository repository, CodeGenerator codeGenerator) {
        super(repository, codeGenerator);
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.PAYMENT;
    }

    @Override
    protected Specification<Payment> buildCustomSpec(PaymentFilter filter) {
        Specification<Payment> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

        if (filter.getOrderId() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("order").get("id"), filter.getOrderId()));
        }

        if (filter.getPaymentMethod() != null && !filter.getPaymentMethod().isBlank()) {
            String like = "%" + filter.getPaymentMethod().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("paymentMethod")), like));
        }

        if (filter.getMinAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("amount"), filter.getMinAmount()));
        }

        if (filter.getMaxAmount() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("amount"), filter.getMaxAmount()));
        }

        if (filter.getPaidAtFrom() != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(
                    root.get("paidAt"), filter.getPaidAtFrom()));
        }

        if (filter.getPaidAtTo() != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(
                    root.get("paidAt"), filter.getPaidAtTo()));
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
}
