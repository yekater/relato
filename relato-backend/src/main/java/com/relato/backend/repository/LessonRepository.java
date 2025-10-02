package com.relato.backend.repository;

import com.relato.backend.model.Lesson;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LessonRepository extends JpaRepository<Lesson, Long> {
    /**
     * Finds lessons where the title OR any tag contains the search term (case-insensitive).
     * Spring Data JPA interprets the method name to generate the query.
     */
    Page<Lesson> findByTitleContainingIgnoreCaseOrTagsContainingIgnoreCase(
            String titleSearch,
            String tagsSearch,
            Pageable pageable
    );
}