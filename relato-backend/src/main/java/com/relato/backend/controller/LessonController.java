package com.relato.backend.controller;

import com.relato.backend.dto.LessonListResponse;
import com.relato.backend.model.Lesson;
import com.relato.backend.service.LessonService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/lessons")
public class LessonController {

    private final LessonService lessonService;

    public LessonController(LessonService lessonService) {
        this.lessonService = lessonService;
    }

    // Create a new lesson
    @PostMapping
    public ResponseEntity<Lesson> createLesson(@RequestBody Lesson lesson) {
        Lesson createdLesson = lessonService.createLesson(lesson);
        return ResponseEntity.ok(createdLesson);
    }

    // Get lesson by ID
    @GetMapping("/{id}")
    public ResponseEntity<Lesson> getLesson(@PathVariable Long id) {
        Optional<Lesson> lesson = lessonService.getLessonById(id);
        return lesson.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Get all lessons with optional search and pagination
    @GetMapping
    public ResponseEntity<LessonListResponse> getAllLessons(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @RequestParam(required = false) String search
    ) {
        LessonListResponse response = lessonService.getAllLessons(page, pageSize, search);
        return ResponseEntity.ok(response);
    }

    // Update a lesson by ID
    @PutMapping("/{id}")
    public ResponseEntity<Lesson> updateLesson(@PathVariable Long id, @RequestBody Lesson lesson) {
        Optional<Lesson> updatedLesson = lessonService.updateLesson(id, lesson);
        return updatedLesson.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Delete a lesson by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<Boolean> deleteLesson(@PathVariable Long id) {
        boolean deleted = lessonService.deleteLesson(id);
        return ResponseEntity.ok(deleted);
    }
}
