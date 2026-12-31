package com.example.demo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.demo.entity.SidebarFunctionMapping;

public interface SidebarFunctionMappingRepository extends BaseRepository<SidebarFunctionMapping> {

    @Query("""
            SELECT m FROM SidebarFunctionMapping m
            JOIN FETCH m.sysFunction
            WHERE m.active = true
            ORDER BY m.sidebarCode ASC, m.action ASC, m.id ASC
            """)
    List<SidebarFunctionMapping> findAllActiveWithFunction();

    @Modifying
    @Query("""
            DELETE FROM SidebarFunctionMapping m
            WHERE m.sidebarCode = :sidebarCode
              AND UPPER(m.action) = UPPER(:action)
            """)
    void deleteBySidebarCodeAndAction(
            @Param("sidebarCode") String sidebarCode,
            @Param("action") String action);
}
