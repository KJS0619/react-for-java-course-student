package com.teamboard.api.dto.auth;

/**
 * 프론트엔드 authApi.ts의 LoginResponse({ token, user })와 1:1 대응.
 */
public record LoginResponseDto(String token, UserResponseDto user) {
}
