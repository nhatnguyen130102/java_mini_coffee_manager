package com.example.demo.config;

import java.util.Optional;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.domain.AuditorAware;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import com.example.demo.security.CustomUserDetails;

@Configuration
public class AuditorConfig {

    @Bean
    public AuditorAware<String> auditorAware() {
        return () -> {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            if (auth == null || !auth.isAuthenticated() || auth instanceof AnonymousAuthenticationToken) {
                return Optional.of("SYSTEM");
            }

            Object principal = auth.getPrincipal();
            if (principal instanceof CustomUserDetails userDetails) {
                // Có thể trả username, email, hoặc userDetails.getId() + ":" + username tùy
                // chuẩn log
                return Optional.of(userDetails.getUsername());
            }

            return Optional.ofNullable(auth.getName())
                    .filter(name -> !name.isBlank())
                    .or(() -> Optional.of("SYSTEM"));
        };
    }
}