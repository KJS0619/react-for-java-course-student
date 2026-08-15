package com.teamboard.api.dto.common;

import com.teamboard.api.domain.User;

/**
 * 프론트엔드의 Pick&lt;User, "id" | "nickname"&gt;와 1:1 대응.
 * Post/Comment/Report의 author, reporter 필드에 그대로 쓰인다.
 */
public record UserSummaryDto(Long id, String nickname) {
    public static UserSummaryDto from(User user) {
        return new UserSummaryDto(user.getId(), user.getNickname());
    }
}
