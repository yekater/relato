package com.relato.backend.dto;

import com.relato.backend.model.Lesson;
import java.util.List;

public class LessonListResponse{

    int page;

    public LessonListResponse(int page, int pageSize, String search) {
        this.page = page;
        this.pageSize = pageSize;
        this.search = search;
    }

    int pageSize;
    String search;

    public LessonListResponse(List<Lesson> content, LessonListResponse meta) {
    }
}
