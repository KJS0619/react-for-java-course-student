package com.teamboard.api.repository;

import com.teamboard.api.domain.Category;
import com.teamboard.api.domain.Post;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface PostRepository extends JpaRepository<Post, Long> {

    @Query("""
            SELECT p FROM Post p
            WHERE (:category IS NULL OR p.category = :category)
              AND (:keyword IS NULL OR p.title LIKE CONCAT('%', :keyword, '%'))
            ORDER BY p.createdAt DESC
            """)
    Page<Post> search(@Param("category") Category category, @Param("keyword") String keyword, Pageable pageable);
}
