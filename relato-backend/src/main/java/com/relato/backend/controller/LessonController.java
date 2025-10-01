package com.relato.backend.controller;

import com.relato.backend.model.Lesson;
import com.relato.backend.repository.LessonRepository;
import com.relato.backend.dto.*;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.data.domain.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/lessons")
// Note: Assumes you have CorsConfig.java set up for global CORS handling
public class LessonController {

    private final LessonRepository lessonRepository;

    public LessonController(LessonRepository lessonRepository) {
        this.lessonRepository = lessonRepository;
    }

    // --- 1. GET /api/lessons - list with pagination + search
    @GetMapping
    public LessonResponse getAllLessons(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @RequestParam(required = false) String search
    ) {
        int pageIndex = page > 0 ? page - 1 : 0;
        Pageable pageable = PageRequest.of(pageIndex, pageSize);

        Page<Lesson> lessonPage;
        if (search != null && !search.trim().isEmpty()) {
            // This method must exist in your LessonRepository
            lessonPage = lessonRepository.searchByTitleOrTag(search.trim(), pageable);
        } else {
            lessonPage = lessonRepository.findAll(pageable);
        }

        // This call is now fixed by the change in PaginationMeta.java
        PaginationMeta meta = new PaginationMeta(
                lessonPage.getNumber() + 1, // Page is 0-indexed, so add 1 for user view
                lessonPage.getSize(),
                lessonPage.getTotalElements(),
                lessonPage.getTotalPages()
        );

        return new LessonResponse(lessonPage.getContent(), meta);
    }

    // --- 2. GET /api/lessons/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Lesson> getLessonById(@PathVariable Long id) {
        Optional<Lesson> lesson = lessonRepository.findById(id);
        return lesson.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // --- 3. POST /api/lessons
    @PostMapping
    public ResponseEntity<Lesson> createLesson(@RequestBody Lesson lesson) {
        if (lesson.getTitle() == null || lesson.getTitle().trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        Lesson savedLesson = lessonRepository.save(lesson);
        return ResponseEntity.status(201).body(savedLesson);
    }

    // --- 4. PUT /api/lessons/{id}
    @PutMapping("/{id}")
    public ResponseEntity<Lesson> updateLesson(
            @PathVariable Long id,
            @RequestBody Lesson lessonDetails
    ) {
        return lessonRepository.findById(id)
                .map(lesson -> {
                    lesson.setTitle(lessonDetails.getTitle());
                    lesson.setDescription(lessonDetails.getDescription());
                    lesson.setTags(lessonDetails.getTags());
                    lesson.setSubtitle(lessonDetails.getSubtitle());
                    lesson.setExplanationText(lessonDetails.getExplanationText());
                    lesson.setExplanationTranslation(lessonDetails.getExplanationTranslation());
                    lesson.setContentBlocks(lessonDetails.getContentBlocks());
                    // updatedAt handled by @UpdateTimestamp
                    Lesson updatedLesson = lessonRepository.save(lesson);
                    return ResponseEntity.ok(updatedLesson);
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // --- 5. DELETE /api/lessons/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLesson(@PathVariable Long id) {
        if (lessonRepository.existsById(id)) {
            lessonRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}