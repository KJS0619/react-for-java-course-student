package com.teamboard.api.exception;

/**
 * 37강 "에러 응답 형식은 미리 합의" — 모든 에러를 { "message": "..." } 형태로 통일.
 * 프론트엔드는 error.response?.data?.message로 이 값을 그대로 읽는다(30강 참고).
 */
public record ErrorResponse(String message) {
}
