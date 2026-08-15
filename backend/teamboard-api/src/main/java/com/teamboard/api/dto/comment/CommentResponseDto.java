package com.teamboard.api.dto.comment;

import com.teamboard.api.domain.Comment;
import com.teamboard.api.dto.common.UserSummaryDto;

import java.time.LocalDateTime;

/**
 * 프론트엔드 Comment 타입과 1:1 대응 (src/types/comment.ts 참고).
 */
public record CommentResponseDto(
        Long id,
        Long postId,
        UserSummaryDto author,
        String content,
        LocalDateTime createdAt
) {
    public static CommentResponseDto from(Comment comment) {
        return new CommentResponseDto(
                comment.getId(),
                comment.getPost().getId(),
                UserSummaryDto.from(comment.getAuthor()),
                comment.getContent(),
                comment.getCreatedAt()
        );
    }
}
