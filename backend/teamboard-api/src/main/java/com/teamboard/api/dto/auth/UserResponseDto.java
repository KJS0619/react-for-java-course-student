package com.teamboard.api.dto.auth;

import com.teamboard.api.domain.Role;
import com.teamboard.api.domain.User;

/**
 * 프론트엔드 User 타입(전체)과 1:1 대응 — 로그인 응답, 관리자 회원 목록에 쓰임.
 */
public record UserResponseDto(Long id, String email, String nickname, Role role) {
    public static UserResponseDto from(User user) {
        return new UserResponseDto(user.getId(), user.getEmail(), user.getNickname(), user.getRole());
    }
}
