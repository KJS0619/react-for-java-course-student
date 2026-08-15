package com.teamboard.api.dto.post;

import com.teamboard.api.domain.Category;
import com.teamboard.api.domain.Post;
import com.teamboard.api.dto.common.UserSummaryDto;

import java.time.LocalDateTime;

/**
 * 프론트엔드 Post 타입과 1:1 대응 (src/types/post.ts 참고).
 */
public record PostResponseDto(
        Long id,
        String title,
        String content,
        UserSummaryDto author,
        Category category,
        long viewCount,
        LocalDateTime createdAt
) {
    public static PostResponseDto from(Post post) {
        return new PostResponseDto(
                post.getId(),
                post.getTitle(),
                post.getContent(),
                UserSummaryDto.from(post.getAuthor()),
                post.getCategory(),
                post.getViewCount(),
                post.getCreatedAt()
        );
    }
}
