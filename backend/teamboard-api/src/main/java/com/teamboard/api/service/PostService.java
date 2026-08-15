package com.teamboard.api.service;

import com.teamboard.api.domain.Category;
import com.teamboard.api.domain.Post;
import com.teamboard.api.domain.User;
import com.teamboard.api.dto.common.PageResponse;
import com.teamboard.api.dto.post.PostCreateRequestDto;
import com.teamboard.api.dto.post.PostResponseDto;
import com.teamboard.api.exception.ForbiddenException;
import com.teamboard.api.exception.ResourceNotFoundException;
import com.teamboard.api.repository.PostRepository;
import com.teamboard.api.repository.UserRepository;
import com.teamboard.api.security.AuthenticatedUser;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

@Service
@Transactional(readOnly = true)
public class PostService {

    private static final int PAGE_SIZE = 10;

    private final PostRepository postRepository;
    private final UserRepository userRepository;

    public PostService(PostRepository postRepository, UserRepository userRepository) {
        this.postRepository = postRepository;
        this.userRepository = userRepository;
    }

    public PageResponse<PostResponseDto> search(int page, String categoryLabel, String keyword) {
        Category category = StringUtils.hasText(categoryLabel) ? Category.fromLabel(categoryLabel) : null;
        String normalizedKeyword = StringUtils.hasText(keyword) ? keyword : null;

        Page<Post> result = postRepository.search(category, normalizedKeyword, PageRequest.of(page, PAGE_SIZE));
        return PageResponse.of(result, PostResponseDto::from);
    }

    public PostResponseDto findById(Long id) {
        Post post = getPostOrThrow(id);
        return PostResponseDto.from(post);
    }

    @Transactional
    public PostResponseDto create(AuthenticatedUser authenticatedUser, PostCreateRequestDto request) {
        User author = userRepository.findById(authenticatedUser.id())
                .orElseThrow(() -> new ResourceNotFoundException("사용자를 찾을 수 없습니다."));

        Post post = new Post(request.title(), request.content(), author, Category.FREE);
        return PostResponseDto.from(postRepository.save(post));
    }

    @Transactional
    public void delete(AuthenticatedUser authenticatedUser, Long id) {
        Post post = getPostOrThrow(id);
        if (!post.isWrittenBy(authenticatedUser.id())) {
            throw new ForbiddenException("본인이 작성한 게시글만 삭제할 수 있습니다.");
        }
        postRepository.delete(post);
    }

    Post getPostOrThrow(Long id) {
        return postRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("존재하지 않는 게시글입니다."));
    }
}
