package com.teamboard.api.security;

import com.teamboard.api.domain.Role;

/**
 * SecurityContext에 저장되는 인증된 사용자 정보 (JWT 클레임에서 추출).
 */
public record AuthenticatedUser(Long id, String email, Role role) {
}
