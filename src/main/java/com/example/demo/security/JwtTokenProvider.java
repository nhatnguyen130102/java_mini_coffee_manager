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

    private final SecretKey signingKey;
    private final long jwtExpiration;

    // Constructor Injection
    public JwtTokenProvider(
            @Value("${app.jwt.secret}") String secret,
            @Value("${app.jwt.expiration-ms:900000}") long jwtExpiration) {

        byte[] keyBytes = Decoders.BASE64.decode(secret);

        if (keyBytes.length < 64) {
            throw new IllegalArgumentException(
                    "JWT secret must contain at least 64 bytes for HS512");
        }

        if (jwtExpiration <= 0) {
            throw new IllegalArgumentException(
                    "JWT expiration must be positive");
        }

        this.signingKey = Keys.hmacShaKeyFor(keyBytes);
        this.jwtExpiration = jwtExpiration;
    }

    // 1. Tạo JWT từ thông tin người dùng
    public String generateToken(CustomUserDetails userDetails) {

        Date now = new Date();

        Date expiryDate = new Date(
                now.getTime() + jwtExpiration);

        return Jwts.builder()
                .subject(
                        String.valueOf(userDetails.getUser().getId()))
                .issuedAt(now)
                .expiration(expiryDate)
                .signWith(signingKey, Jwts.SIG.HS512)
                .compact();
    }

    // 2. Lấy User ID từ JWT
    public Long getUserIdFromJWT(String token) {

        Claims claims = Jwts.parser()
                .verifyWith(signingKey)
                .build()
                .parseSignedClaims(token)
                .getPayload();

        return Long.parseLong(claims.getSubject());
    }

    // 3. Kiểm tra JWT hợp lệ
    public boolean validateToken(String authToken) {

        try {

            Jwts.parser()
                    .verifyWith(signingKey)
                    .build()
                    .parseSignedClaims(authToken);

            return true;

        } catch (ExpiredJwtException ex) {

            log.warn("JWT token has expired");

        } catch (JwtException ex) {

            log.warn("Invalid JWT token: {}", ex.getMessage());

        } catch (IllegalArgumentException ex) {

            log.warn("JWT token is empty or invalid");

        }

        return false;
    }

    public long getExpirationInSeconds() {
        return TimeUnit.MILLISECONDS.toSeconds(jwtExpiration);
    }
}