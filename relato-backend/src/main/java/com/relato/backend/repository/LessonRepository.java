package com.relato.backend.repository;

import com.relato.backend.model.Lesson;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface LessonRepository extends JpaRepository<Lesson, Long> {

    /**
     * Custom search by title OR tags (case-insensitive).
     */
    @Query("SELECT DISTINCT l FROM Lesson l LEFT JOIN l.tags t " +
            "WHERE LOWER(l.title) LIKE LOWER(CONCAT('%', :search, '%')) " +
            "   OR LOWER(t) LIKE LOWER(CONCAT('%', :search, '%'))")
    Page<Lesson> searchByTitleOrTag(@Param("search") String search, Pageable pageable);
}
