package com.teamboard.api.domain;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

/**
 * 프론트엔드(TypeScript)의 "자유" | "질문" | "공지" 리터럴 유니온과 1:1 대응.
 * JSON 상에서는 한글 라벨로 직렬화/역직렬화된다.
 */
public enum Category {
    FREE("자유"),
    QUESTION("질문"),
    NOTICE("공지");

    private final String label;

    Category(String label) {
        this.label = label;
    }

    @JsonValue
    public String getLabel() {
        return label;
    }

    @JsonCreator
    public static Category fromLabel(String label) {
        for (Category category : values()) {
            if (category.label.equals(label)) {
                return category;
            }
        }
        throw new IllegalArgumentException("알 수 없는 카테고리: " + label);
    }
}
