package com.example.demo.security;

import java.util.Date;
import java.util.concurrent.TimeUnit;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

import lombok.extern.slf4j.Slf4j;

@Component
@Slf4j
public class JwtTokenProvider {

    private static final String TOKEN_TYPE_CLAIM = "type";
    private static final String TOKEN_TYPE_ACCESS = "access";
    private static final String TOKEN_TYPE_REFRESH = "refresh";

    private final SecretKey signingKey;
    private final long jwtExpiration;
    private final long refreshJwtExpiration;

    // Constructor Injection
    public JwtTokenProvider(
            @Value("${app.jwt.secret}") String secret,
            @Value("${app.jwt.expiration-ms:3600000}") long jwtExpiration,
            @Value("${app.jwt.refresh-expiration-ms:604800000}") long refreshJwtExpiration) {

        byte[] keyBytes = Decoders.BASE64.decode(secret);

        if (keyBytes.length < 64) {
            throw new IllegalArgumentException(
                    "JWT secret must contain at least 64 bytes for HS512");
        }

        if (jwtExpiration <= 0) {
            throw new IllegalArgumentException(
                    "JWT expiration must be positive");
        }

        if (refreshJwtExpiration <= 0) {
            throw new IllegalArgumentException(
                    "JWT refresh expiration must be positive");
        }

        this.signingKey = Keys.hmacShaKeyFor(keyBytes);
        this.jwtExpiration = jwtExpiration;
        this.refreshJwtExpiration = refreshJwtExpiration;
    }

    // 1. Tạo Access Token từ thông tin người dùng
    public String generateToken(CustomUserDetails userDetails) {
        return buildToken(userDetails, jwtExpiration, TOKEN_TYPE_ACCESS);
    }

    // 2. Tạo Refresh Token từ thông tin người dùng
    public String generateRefreshToken(CustomUserDetails userDetails) {
        return buildToken(userDetails, refreshJwtExpiration, TOKEN_TYPE_REFRESH);
    }

    private String buildToken(CustomUserDetails userDetails, long expirationMs, String type) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + expirationMs);

        return Jwts.builder()
                .subject(String.valueOf(userDetails.getUser().getId()))
                .claim(TOKEN_TYPE_CLAIM, type)
                .issuedAt(now)
                .expiration(expiryDate)
                .signWith(signingKey, Jwts.SIG.HS512)
                .compact();
    }

    private Claims parseClaims(String token) {
        return Jwts.parser()
                .verifyWith(signingKey)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    // 3. Lấy User ID từ JWT
    public Long getUserIdFromJWT(String token) {
        return Long.parseLong(parseClaims(token).getSubject());
    }

    // 4. Kiểm tra Access Token hợp lệ (dùng trong JwtAuthenticationFilter)
    public boolean validateToken(String authToken) {
        try {
            Claims claims = parseClaims(authToken);
            String type = claims.get(TOKEN_TYPE_CLAIM, String.class);
            // Không cho phép dùng refresh token như access token
            return type == null || TOKEN_TYPE_ACCESS.equals(type);
        } catch (ExpiredJwtException ex) {
            log.warn("JWT access token has expired");
        } catch (JwtException ex) {
            log.warn("Invalid JWT access token: {}", ex.getMessage());
        } catch (IllegalArgumentException ex) {
            log.warn("JWT access token is empty or invalid");
        }
        return false;
    }

    // 5. Kiểm tra Refresh Token hợp lệ
    public boolean validateRefreshToken(String refreshToken) {
        try {
            Claims claims = parseClaims(refreshToken);
            String type = claims.get(TOKEN_TYPE_CLAIM, String.class);
            return TOKEN_TYPE_REFRESH.equals(type);
        } catch (ExpiredJwtException ex) {
            log.warn("JWT refresh token has expired");
        } catch (JwtException ex) {
            log.warn("Invalid JWT refresh token: {}", ex.getMessage());
        } catch (IllegalArgumentException ex) {
            log.warn("JWT refresh token is empty or invalid");
        }
        return false;
    }

    public long getExpirationInSeconds() {
        return TimeUnit.MILLISECONDS.toSeconds(jwtExpiration);
    }
}
