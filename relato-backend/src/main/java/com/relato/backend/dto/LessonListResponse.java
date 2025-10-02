package com.relato.backend.dto;

import com.relato.backend.model.Lesson;
import java.util.List;

public record LessonListResponse(
        List<Lesson> data,
        LessonListResponse.Meta meta
) {
    public record Meta(
            int page,
            int pageSize,
            long totalElements,
            int totalPages
    ) {}
}