package com.example.demo.service.iService;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.example.demo.viewModel.BaseFilterVM;


public interface IService<T, F extends BaseFilterVM, ID> {

    Page<T> findAll(Pageable pageable, F filter);

    List<T> findAllList(F filter);

    T findById(ID id);

    T create(T entity);

    T update(ID id, T incoming);

    void softDelete(ID id);

    void hardDelete(ID id);
}