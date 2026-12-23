package com.example.demo.config;

import java.util.ArrayList;
import java.util.List;

import org.springdoc.core.customizers.OpenApiCustomizer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.security.SecurityScheme;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.tags.Tag;
@Configuration
public class SwaggerConfig {

        @Bean
        public OpenAPI customOpenAPI() {

                String securitySchemeName = "bearerAuth";

                return new OpenAPI()

                                // Cấu hình JWT cho toàn bộ API
                                .addSecurityItem(
                                                new SecurityRequirement()
                                                                .addList(securitySchemeName))

                                // Khai báo Bearer Authentication
                                .components(
                                                new Components()
                                                                .addSecuritySchemes(
                                                                                securitySchemeName,
                                                                                new SecurityScheme()
                                                                                                .name(securitySchemeName)
                                                                                                .type(SecurityScheme.Type.HTTP)
                                                                                                .scheme("bearer")
                                                                                                .bearerFormat("JWT")));
        }

        @Bean
        public OpenApiCustomizer sortTagsAlphabetically() {
                return openApi -> {
                        if (openApi.getTags() != null) {
                                List<Tag> tags = new ArrayList<>(openApi.getTags());

                                // Đưa tag "Authentication" lên vị trí đầu tiên, các tag khác xếp A-Z
                                tags.sort((t1, t2) -> {
                                        if ("Authentication".equals(t1.getName()))
                                                return -1;
                                        if ("Authentication".equals(t2.getName()))
                                                return 1;
                                        return t1.getName().compareToIgnoreCase(t2.getName());
                                });

                                openApi.setTags(tags);
                        }
                };
        }
}