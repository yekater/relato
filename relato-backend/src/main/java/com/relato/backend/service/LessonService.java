package com.relato.backend.service;

import com.relato.backend.dto.LessonListResponse;
import com.relato.backend.model.Lesson;
import com.relato.backend.repository.LessonRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class LessonService {

    private final LessonRepository lessonRepository;

    public LessonService(LessonRepository lessonRepository) {
        this.lessonRepository = lessonRepository;
    }

    // Create a new lesson
    public Lesson createLesson(Lesson lesson) {
        lesson.setId(null); // Ensure ID is null for new entity
        return lessonRepository.save(lesson);
    }

    // Get lesson by ID
    public Optional<Lesson> getLessonById(Long id) {
        return lessonRepository.findById(id);
    }

    // List lessons with search and pagination
    public LessonListResponse getPageLessons(int page, int pageSize, String search) {
        int zeroBasedPage = Math.max(0, page - 1);
        PageRequest pageable = PageRequest.of(zeroBasedPage, pageSize, Sort.by("id").descending());

        Page<Lesson> lessonPage;

        if (search != null) {
            lessonPage = lessonRepository.findByTitleContainingIgnoreCaseOrTagsContainingIgnoreCase(search, search, pageable);
        } else {
            lessonPage = lessonRepository.findAll(pageable);
        }

        LessonListResponse meta = new LessonListResponse(
                lessonPage.getNumber() + 1, // back to 1-based page
                lessonPage.getSize(),
                "test"
        );

        return new LessonListResponse(lessonPage.getContent(), meta);
    }

    public List<Lesson> getAllLessons(){
        return lessonRepository.findAll();
    }

    // Update an existing lesson
    public Optional<Lesson> updateLesson(Long id, Lesson lessonDetails) {
        return lessonRepository.findById(id).map(existingLesson -> {
            existingLesson.setTitle(lessonDetails.getTitle());
            existingLesson.setSubtitle(lessonDetails.getSubtitle());
            existingLesson.setDescription(lessonDetails.getDescription());
            existingLesson.setTags(lessonDetails.getTags());
            existingLesson.setExplanationText(lessonDetails.getExplanationText());
            existingLesson.setExplanationTranslation(lessonDetails.getExplanationTranslation());
            existingLesson.setContentBlocks(lessonDetails.getContentBlocks());
            return lessonRepository.save(existingLesson);
        });
    }

    // Delete a lesson by ID
    public boolean deleteLesson(Long id) {
        if (lessonRepository.existsById(id)) {
            lessonRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
