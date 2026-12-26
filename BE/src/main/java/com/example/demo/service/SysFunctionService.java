package com.example.demo.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.method.HandlerMethod;
import org.springframework.web.servlet.mvc.method.RequestMappingInfo;
import org.springframework.web.servlet.mvc.method.annotation.RequestMappingHandlerMapping;

import com.example.demo.common.constants.CodeType;
import com.example.demo.common.generator.CodeGenerator;
import com.example.demo.entity.SysFunction;
import com.example.demo.repository.SysFunctionRepository;
import com.example.demo.service.iService.ISysFunctionService;
import com.example.demo.viewModel.sysFunctionVM.SysFunctionFilter;

import jakarta.transaction.Transactional;

@Service
public class SysFunctionService extends BaseService<SysFunction, SysFunctionFilter, SysFunctionRepository>
        implements ISysFunctionService {
    private final RequestMappingHandlerMapping handlerMapping;

    public SysFunctionService(SysFunctionRepository repository, CodeGenerator codeGenerator,
            RequestMappingHandlerMapping handlerMapping) {
        super(repository, codeGenerator);
        this.handlerMapping = handlerMapping;
    }

    @Transactional
    public int syncFunctions() {

        Map<RequestMappingInfo, HandlerMethod> mappings = handlerMapping.getHandlerMethods();

        List<SysFunction> functions = new ArrayList<>();

        for (Map.Entry<RequestMappingInfo, HandlerMethod> entry : mappings.entrySet()) {

            RequestMappingInfo mappingInfo = entry.getKey();
            HandlerMethod handlerMethod = entry.getValue();

            // Chỉ lấy REST Controller
            Class<?> controllerClass = handlerMethod.getBeanType();

            if (!controllerClass.isAnnotationPresent(RestController.class)) {
                continue;
            }

            String controllerName = controllerClass.getSimpleName();

            String methodName = handlerMethod.getMethod().getName();

            String module = controllerName
                    .replace("Controller", "")
                    .toUpperCase();

            Set<String> paths = mappingInfo.getPatternValues();

            Set<org.springframework.web.bind.annotation.RequestMethod> methods = mappingInfo.getMethodsCondition()
                    .getMethods();

            for (String path : paths) {

                for (org.springframework.web.bind.annotation.RequestMethod method : methods) {

                    String httpMethod = method.name();

                    SysFunction function = repository
                            .findByApiPathAndHttpMethod(path, httpMethod)
                            .orElseGet(SysFunction::new);

                    function.setApiPath(path);
                    function.setHttpMethod(httpMethod);

                    function.setName(methodName);
                    function.setControllerName(controllerName);
                    function.setMethodName(methodName);
                    function.setModule(module);

                    if (function.getId() == null) {
                        function.setCode(codeGenerator.generate(getCodeType()));
                        function.setPublicApi(false);
                    }

                    functions.add(function);
                }
            }
        }

        repository.saveAll(functions);

        return functions.size();
    }

    @Override
    protected CodeType getCodeType() {
        return CodeType.SYS_FUNCTION;
    }

    @Override
    protected Specification<SysFunction> buildCustomSpec(SysFunctionFilter filter) {
        Specification<SysFunction> spec = (root, query, cb) -> cb.conjunction();
        if (filter == null) {
            return spec;
        }

        if (filter.getName() != null && !filter.getName().isBlank()) {
            String like = "%" + filter.getName().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("name")), like));
        }

        if (filter.getDescription() != null && !filter.getDescription().isBlank()) {
            String like = "%" + filter.getDescription().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("description")), like));
        }

        if (filter.getApiPath() != null && !filter.getApiPath().isBlank()) {
            String like = "%" + filter.getApiPath().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("apiPath")), like));
        }

        if (filter.getHttpMethod() != null && !filter.getHttpMethod().isBlank()) {
            String like = "%" + filter.getHttpMethod().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("httpMethod")), like));
        }

        if (filter.getModule() != null && !filter.getModule().isBlank()) {
            String like = "%" + filter.getModule().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("module")), like));
        }

        if (filter.getPermission() != null && !filter.getPermission().isBlank()) {
            String like = "%" + filter.getPermission().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("permission")), like));
        }

        if (filter.getPublicApi() != null) {
            spec = spec.and((root, query, cb) -> cb.equal(
                    root.get("publicApi"), filter.getPublicApi()));
        }

        return spec;
    }
}
