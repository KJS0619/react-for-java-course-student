package com.teamboard.api.config;

import com.teamboard.api.domain.*;
import com.teamboard.api.repository.CommentRepository;
import com.teamboard.api.repository.PostRepository;
import com.teamboard.api.repository.ReportRepository;
import com.teamboard.api.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * TeamBoard 강의 전체에서 써온 목데이터와 같은 내용으로 초기 데이터를 채운다.
 * 이미 데이터가 있으면(재시작 시) 다시 넣지 않는다.
 */
@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PostRepository postRepository;
    private final CommentRepository commentRepository;
    private final ReportRepository reportRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(
            UserRepository userRepository,
            PostRepository postRepository,
            CommentRepository commentRepository,
            ReportRepository reportRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.userRepository = userRepository;
        this.postRepository = postRepository;
        this.commentRepository = commentRepository;
        this.reportRepository = reportRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (userRepository.count() > 0) {
            return;
        }

        User kimDev = userRepository.save(
                new User("kimdev@teamboard.com", passwordEncoder.encode("password123"), "김개발", Role.USER));
        User leeJava = userRepository.save(
                new User("leejava@teamboard.com", passwordEncoder.encode("password123"), "이자바", Role.USER));
        User admin = userRepository.save(
                new User("admin@teamboard.com", passwordEncoder.encode("admin123"), "관리자", Role.ADMIN));

        Post post1 = postRepository.save(
                new Post("첫 게시글", "안녕하세요, 첫 게시글입니다.", kimDev, Category.FREE));
        Post post2 = postRepository.save(
                new Post("질문 있습니다", "React 상태 관리는 언제 배우나요?", leeJava, Category.QUESTION));
        postRepository.save(
                new Post("공지사항입니다", "TeamBoard 오픈을 환영합니다.", admin, Category.NOTICE));

        commentRepository.save(new Comment(post1, leeJava, "반갑습니다!"));

        reportRepository.save(new Report(post2, kimDev, "부적절한 질문입니다."));
        Report resolved = reportRepository.save(new Report(post1, admin, "테스트 신고입니다."));
        resolved.resolve();
    }
}
