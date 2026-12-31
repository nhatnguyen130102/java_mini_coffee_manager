package com.example.demo.security;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import java.util.Collection;
import java.util.Collections;

import com.example.demo.common.constants.UserStatus;
import com.example.demo.entity.User;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class CustomUserDetails implements UserDetails {
    User user;

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        // Mặc định mình sẽ để tất cả là ROLE_USER. Để demo cho đơn giản.
        return Collections.singleton(new SimpleGrantedAuthority("ROLE_USER"));
    }

    // @Override
    // public Collection<? extends GrantedAuthority> getAuthorities() {
    // if (user.getRole() == null) {
    // return Collections.emptyList();
    // }

    // return Collections.singleton(
    // new SimpleGrantedAuthority(
    // "ROLE_" + user.getRole().getName()));
    // }

    @Override
    public String getPassword() {
        return user.getPassword();
    }

    @Override
    public String getUsername() {
        return user.getUsername();
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return !UserStatus.LOCK.name().equalsIgnoreCase(user.getStatus());
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        // Chỉ cho phép kích hoạt (đăng nhập) khi status là "approved"
        return UserStatus.APPROVED.name().equalsIgnoreCase(user.getStatus());
    }

    public Long getId() {
        return user.getId();
    }

    public Long getRoleId() {
        return user.getRole().getId();
    }
}
