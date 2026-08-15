package com.teamboard.api.service;

import com.teamboard.api.domain.Comment;
import com.teamboard.api.domain.Post;
import com.teamboard.api.domain.User;
import com.teamboard.api.dto.comment.CommentCreateRequestDto;
import com.teamboard.api.dto.comment.CommentResponseDto;
import com.teamboard.api.exception.ResourceNotFoundException;
import com.teamboard.api.repository.CommentRepository;
import com.teamboard.api.repository.UserRepository;
import com.teamboard.api.security.AuthenticatedUser;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class CommentService {

    private final CommentRepository commentRepository;
    private final UserRepository userRepository;
    private final PostService postService;

    public CommentService(CommentRepository commentRepository, UserRepository userRepository, PostService postService) {
        this.commentRepository = commentRepository;
        this.userRepository = userRepository;
        this.postService = postService;
    }

    public List<CommentResponseDto> findByPostId(Long postId) {
        return commentRepository.findByPostIdOrderByCreatedAtAsc(postId).stream()
                .map(CommentResponseDto::from)
                .toList();
    }

    @Transactional
    public CommentResponseDto create(AuthenticatedUser authenticatedUser, Long postId, CommentCreateRequestDto request) {
        Post post = postService.getPostOrThrow(postId);
        User author = userRepository.findById(authenticatedUser.id())
                .orElseThrow(() -> new ResourceNotFoundException("사용자를 찾을 수 없습니다."));

        Comment comment = new Comment(post, author, request.content());
        return CommentResponseDto.from(commentRepository.save(comment));
    }
}
