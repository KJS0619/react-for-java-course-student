package com.teamboard.api.dto.report;

import com.teamboard.api.domain.Post;

/**
 * 프론트엔드의 Pick&lt;Post, "id" | "title"&gt;와 1:1 대응. Report.post 필드에 쓰임.
 */
public record PostSummaryDto(Long id, String title) {
    public static PostSummaryDto from(Post post) {
        return new PostSummaryDto(post.getId(), post.getTitle());
    }
}
