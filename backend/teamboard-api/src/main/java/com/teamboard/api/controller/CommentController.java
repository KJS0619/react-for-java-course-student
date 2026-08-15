package com.teamboard.api.controller;

import com.teamboard.api.dto.comment.CommentCreateRequestDto;
import com.teamboard.api.dto.comment.CommentResponseDto;
import com.teamboard.api.security.AuthenticatedUser;
import com.teamboard.api.service.CommentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/posts/{postId}/comments")
public class CommentController {

    private final CommentService commentService;

    public CommentController(CommentService commentService) {
        this.commentService = commentService;
    }

    @GetMapping
    public List<CommentResponseDto> list(@PathVariable Long postId) {
        return commentService.findByPostId(postId);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CommentResponseDto create(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long postId,
            @Valid @RequestBody CommentCreateRequestDto request
    ) {
        return commentService.create(user, postId, request);
    }
}
