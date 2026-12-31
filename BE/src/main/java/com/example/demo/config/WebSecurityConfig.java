package com.example.demo.config;

import com.example.demo.security.JwtAuthenticationFilter;
import com.example.demo.security.JwtTokenProvider;
import com.example.demo.service.UserService;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;

import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfigurationSource;

import jakarta.servlet.DispatcherType;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class WebSecurityConfig {
        // 1. Authentication Manager
        @Bean
        public AuthenticationManager authenticationManager(
                        UserService userService,
                        PasswordEncoder passwordEncoder) {

                DaoAuthenticationProvider authProvider = new DaoAuthenticationProvider(userService);

                authProvider.setPasswordEncoder(passwordEncoder);

                return new ProviderManager(authProvider);
        }

        // 2. Security Filter Chain
        @Bean
        public SecurityFilterChain securityFilterChain(
                        HttpSecurity http,
                        JwtTokenProvider tokenProvider,
                        CorsConfigurationSource corsConfigurationSource,
                        UserService userService) throws Exception {

                JwtAuthenticationFilter jwtFilter = new JwtAuthenticationFilter(
                                tokenProvider,
                                userService);

                http
                                .csrf(csrf -> csrf.disable())
                                .cors(cors -> cors.configurationSource(corsConfigurationSource))
                                .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))

                                .authorizeHttpRequests(auth -> auth

                                                .dispatcherTypeMatchers(
                                                                DispatcherType.ERROR)
                                                .permitAll()

                                                // Cho phép truy cập trang chủ
                                                .requestMatchers(
                                                                // "",
                                                                "/",
                                                                "/index.html")
                                                .permitAll()

                                                // 1. Cho phép truy cập Swagger UI
                                                .requestMatchers(
                                                                "/swagger-ui/**",
                                                                "/swagger-ui.html",
                                                                "/v3/api-docs/**")
                                                .permitAll()

                                                // 2. Cho phép đăng nhập, đăng ký và làm mới token
                                                .requestMatchers(
                                                                HttpMethod.POST,
                                                                "/admin/api/auth/login",
                                                                "/admin/api/auth/register",
                                                                "/admin/api/auth/refresh")
                                                .permitAll()

                                                // 3. Các API còn lại phải có JWT hợp lệ
                                                .anyRequest().authenticated())

                                .addFilterBefore(
                                                jwtFilter,
                                                UsernamePasswordAuthenticationFilter.class);

                return http.build();
        }
}