package com.example.demo.viewModel.supplierVM;

import com.example.demo.viewModel.BaseFilterVM;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SupplierFilterVM extends BaseFilterVM {
    private String name;
    private String contactName;
    private String phoneNumber;
    private String email;
    private String address;
    private String taxCode;
}
