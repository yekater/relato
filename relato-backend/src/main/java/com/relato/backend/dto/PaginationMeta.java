package com.relato.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor // <-- This generates the constructor required by LessonController
public class PaginationMeta {
    private int page;
    private int pageSize;
    private long total;
    private int totalPages;
}