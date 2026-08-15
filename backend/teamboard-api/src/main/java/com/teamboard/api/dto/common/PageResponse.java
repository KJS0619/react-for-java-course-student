package com.teamboard.api.dto.common;

import org.springframework.data.domain.Page;

import java.util.List;
import java.util.function.Function;

/**
 * 프론트엔드 PageResponse&lt;T&gt;(content/page/totalPages/totalElements)와 1:1 대응.
 * Spring Data의 Page&lt;T&gt;는 필드명이 다르므로(getNumber() 등) 그대로 내려주지 않고 이 DTO로 변환한다.
 */
public record PageResponse<T>(
        List<T> content,
        int page,
        int totalPages,
        long totalElements
) {
    public static <S, T> PageResponse<T> of(Page<S> source, Function<S, T> mapper) {
        return new PageResponse<>(
                source.getContent().stream().map(mapper).toList(),
                source.getNumber(),
                source.getTotalPages(),
                source.getTotalElements()
        );
    }
}
