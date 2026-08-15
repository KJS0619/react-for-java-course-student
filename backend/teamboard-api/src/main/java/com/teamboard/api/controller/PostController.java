package com.teamboard.api.controller;

import com.teamboard.api.dto.common.PageResponse;
import com.teamboard.api.dto.post.PostCreateRequestDto;
import com.teamboard.api.dto.post.PostResponseDto;
import com.teamboard.api.security.AuthenticatedUser;
import com.teamboard.api.service.PostService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/posts")
public class PostController {

    private final PostService postService;

    public PostController(PostService postService) {
        this.postService = postService;
    }

    @GetMapping
    public PageResponse<PostResponseDto> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String keyword
    ) {
        return postService.search(page, category, keyword);
    }

    @GetMapping("/{id}")
    public PostResponseDto detail(@PathVariable Long id) {
        return postService.findById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public PostResponseDto create(
            @AuthenticationPrincipal AuthenticatedUser user,
            @Valid @RequestBody PostCreateRequestDto request
    ) {
        return postService.create(user, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@AuthenticationPrincipal AuthenticatedUser user, @PathVariable Long id) {
        postService.delete(user, id);
    }
}
