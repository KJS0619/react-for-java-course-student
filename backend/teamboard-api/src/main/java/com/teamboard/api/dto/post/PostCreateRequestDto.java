package com.teamboard.api.dto.post;

import jakarta.validation.constraints.NotBlank;

/**
 * 프론트엔드 createPostApi(title, content)와 대응.
 * author는 요청 본문에 없음 — 인증된 사용자에서 서버가 판단(28강 참고).
 * category는 프론트에서 안 보내므로 서버 기본값(자유)을 사용.
 */
public record PostCreateRequestDto(
        @NotBlank(message = "제목을 입력해주세요.") String title,
        @NotBlank(message = "내용을 입력해주세요.") String content
) {
}
