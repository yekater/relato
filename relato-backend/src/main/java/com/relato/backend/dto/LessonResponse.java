package com.relato.backend.dto;

import com.relato.backend.model.Lesson;
import java.util.List;

public class LessonResponse {

    private List<Lesson> data;
    private PaginationMeta meta;

    // No-arg constructor
    public LessonResponse() { }

    // All-args constructor used by controller
    public LessonResponse(List<Lesson> data, PaginationMeta meta) {
        this.data = data;
        this.meta = meta;
    }

    public List<Lesson> getData() {
        return data;
    }

    public void setData(List<Lesson> data) {
        this.data = data;
    }

    public PaginationMeta getMeta() {
        return meta;
    }

    public void setMeta(PaginationMeta meta) {
        this.meta = meta;
    }
}
