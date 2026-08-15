package com.teamboard.api.dto.comment;

import jakarta.validation.constraints.NotBlank;

public record CommentCreateRequestDto(
        @NotBlank(message = "댓글 내용을 입력해주세요.") String content
) {
}
