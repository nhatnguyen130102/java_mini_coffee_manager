package com.example.demo.service;

import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.example.demo.common.constants.UserStatus;
import com.example.demo.entity.User;
import com.example.demo.exception.DuplicateResourceException;
import com.example.demo.mapper.UserMapper;
import com.example.demo.repository.UserRepository;
import com.example.demo.security.CustomUserDetails;
import com.example.demo.security.JwtTokenProvider;
import com.example.demo.viewModel.authVM.AuthResponse;
import com.example.demo.viewModel.authVM.LoginRequest;
import com.example.demo.viewModel.authVM.RefreshTokenRequest;
import com.example.demo.viewModel.authVM.RegisterRequest;
import com.example.demo.viewModel.userVM.UserResponseVM;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;

    private final PasswordEncoder passwordEncoder;

    private final AuthenticationManager authenticationManager;

    private final JwtTokenProvider jwtTokenProvider;

    private final UserMapper userMapper;

    private final UserService userService;

    // ==============================
    // LOGIN
    // ==============================

    public AuthResponse login(LoginRequest request) {

        // 1. Xác thực username/email và password
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsernameOrEmail(),
                        request.getPassword()));

        // 2. Lấy UserDetails
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();

        // 3. Tạo Access Token & Refresh Token
        String accessToken = jwtTokenProvider.generateToken(userDetails);
        String refreshToken = jwtTokenProvider.generateRefreshToken(userDetails);

        // 4. Mapping User -> UserResponseVM
        UserResponseVM userResponse = userMapper.toResponse(userDetails.getUser());

        // 5. Tạo AuthResponse
        return new AuthResponse(
                accessToken,
                refreshToken,
                "Bearer",
                jwtTokenProvider.getExpirationInSeconds(),
                userResponse);
    }

    // ==============================
    // REFRESH TOKEN
    // ==============================

    public AuthResponse refresh(RefreshTokenRequest request) {
        String refreshToken = request.getRefreshToken();

        if (!jwtTokenProvider.validateRefreshToken(refreshToken)) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Refresh token không hợp lệ hoặc đã hết hạn");
        }

        Long userId = jwtTokenProvider.getUserIdFromJWT(refreshToken);
        CustomUserDetails userDetails = (CustomUserDetails) userService.loadUserById(userId);
        User user = userDetails.getUser();

        if (!Boolean.TRUE.equals(user.getActive())) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Tài khoản đã bị khóa");
        }

        String newAccessToken = jwtTokenProvider.generateToken(userDetails);
        String newRefreshToken = jwtTokenProvider.generateRefreshToken(userDetails);
        UserResponseVM userResponse = userMapper.toResponse(user);

        return new AuthResponse(
                newAccessToken,
                newRefreshToken,
                "Bearer",
                jwtTokenProvider.getExpirationInSeconds(),
                userResponse);
    }

    // ==============================
    // REGISTER
    // ==============================

    @Transactional
    public UserResponseVM register(RegisterRequest request) {

        // 1. Kiểm tra Username
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new DuplicateResourceException(
                    "Username already exists");
        }

        // 2. Kiểm tra Email
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException(
                    "Email already exists");
        }

        // 3. Mapping RegisterRequest -> User
        User user = userMapper.toEntity(request);

        // 4. Mã hóa mật khẩu
        user.setPassword(
                passwordEncoder.encode(request.getPassword()));

        user.setStatus(UserStatus.NEW.name());

        // 5. Lưu database
        User savedUser = userRepository.save(user);

        // 6. Mapping User -> UserResponse
        return userMapper.toResponse(savedUser);
    }
}