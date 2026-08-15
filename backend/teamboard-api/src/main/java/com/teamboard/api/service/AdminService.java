package com.teamboard.api.service;

import com.teamboard.api.domain.Post;
import com.teamboard.api.domain.Report;
import com.teamboard.api.domain.User;
import com.teamboard.api.dto.admin.UpdateRoleRequestDto;
import com.teamboard.api.dto.auth.UserResponseDto;
import com.teamboard.api.dto.common.PageResponse;
import com.teamboard.api.dto.post.PostResponseDto;
import com.teamboard.api.dto.report.ReportResponseDto;
import com.teamboard.api.exception.ResourceNotFoundException;
import com.teamboard.api.repository.PostRepository;
import com.teamboard.api.repository.ReportRepository;
import com.teamboard.api.repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class AdminService {

    private static final int PAGE_SIZE = 20;

    private final UserRepository userRepository;
    private final PostRepository postRepository;
    private final ReportRepository reportRepository;

    public AdminService(UserRepository userRepository, PostRepository postRepository, ReportRepository reportRepository) {
        this.userRepository = userRepository;
        this.postRepository = postRepository;
        this.reportRepository = reportRepository;
    }

    public PageResponse<UserResponseDto> findAllUsers(int page) {
        Page<User> result = userRepository.findAll(PageRequest.of(page, PAGE_SIZE));
        return PageResponse.of(result, UserResponseDto::from);
    }

    @Transactional
    public UserResponseDto updateUserRole(Long userId, UpdateRoleRequestDto request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("존재하지 않는 회원입니다."));
        user.changeRole(request.role());
        return UserResponseDto.from(user);
    }

    public PageResponse<PostResponseDto> findAllPosts(int page) {
        Page<Post> result = postRepository.findAll(PageRequest.of(page, PAGE_SIZE));
        return PageResponse.of(result, PostResponseDto::from);
    }

    @Transactional
    public void deletePost(Long postId) {
        if (!postRepository.existsById(postId)) {
            throw new ResourceNotFoundException("존재하지 않는 게시글입니다.");
        }
        postRepository.deleteById(postId);
    }

    public PageResponse<ReportResponseDto> findAllReports(int page) {
        Page<Report> result = reportRepository.findAllByOrderByCreatedAtDesc(PageRequest.of(page, PAGE_SIZE));
        return PageResponse.of(result, ReportResponseDto::from);
    }

    @Transactional
    public ReportResponseDto resolveReport(Long reportId) {
        Report report = reportRepository.findById(reportId)
                .orElseThrow(() -> new ResourceNotFoundException("존재하지 않는 신고입니다."));
        report.resolve();
        return ReportResponseDto.from(report);
    }
}
