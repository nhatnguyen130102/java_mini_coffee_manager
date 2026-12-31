package com.example.demo.security;

import com.example.demo.service.UserService;

import java.io.IOException;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;

import org.springframework.util.StringUtils;
import org.springframework.web.filter.OncePerRequestFilter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import lombok.extern.slf4j.Slf4j;

@Slf4j
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtTokenProvider tokenProvider;

    private final UserService userService;

    public JwtAuthenticationFilter(
            JwtTokenProvider tokenProvider,
            UserService userService) {

        this.tokenProvider = tokenProvider;
        this.userService = userService;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        try {

            // 1. Lấy JWT từ request
            String jwt = getJwtFromRequest(request);

            // 2. Kiểm tra JWT
            if (StringUtils.hasText(jwt)
                    && tokenProvider.validateToken(jwt)
                    && SecurityContextHolder.getContext()
                            .getAuthentication() == null) {

                // 3. Lấy User ID từ JWT
                Long userId = tokenProvider.getUserIdFromJWT(jwt);

                // 4. Lấy UserDetails từ database
                UserDetails userDetails = userService.loadUserById(userId);

                // 5. Tạo Authentication
                UsernamePasswordAuthenticationToken authentication = new UsernamePasswordAuthenticationToken(
                        userDetails,
                        null,
                        userDetails.getAuthorities());

                authentication.setDetails(
                        new WebAuthenticationDetailsSource()
                                .buildDetails(request));

                // 6. Lưu Authentication vào SecurityContext
                SecurityContextHolder.getContext()
                        .setAuthentication(authentication);

            }

        } catch (Exception ex) {

            log.warn(
                    "Could not set user authentication: {}",
                    ex.getMessage());

        }

        // 7. Tiếp tục Filter Chain
        filterChain.doFilter(request, response);
    }

    private String getJwtFromRequest(
            HttpServletRequest request) {

        String bearerToken = request.getHeader("Authorization");

        if (StringUtils.hasText(bearerToken)
                && bearerToken.startsWith("Bearer ")) {

            return bearerToken.substring(7);
        }

        return null;
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {

        String path = request.getServletPath();

        return path.equals("/admin/api/auth/login")
                || path.equals("/admin/api/auth/register")
                || path.equals("/admin/api/auth/refresh")
                || path.equals("/")
                || path.equals("/index.html")
                || path.equals("/swagger-ui.html")
                || path.startsWith("/swagger-ui/")
                || path.equals("/v3/api-docs")
                || path.startsWith("/v3/api-docs/");
    }
}