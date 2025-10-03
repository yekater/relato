package com.relato.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
public class LessonContentBlock {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // relation with Lesson
    @ManyToOne
    @JoinColumn(name = "lesson_id")
    private Lesson lesson;

    private Integer blockOrder;

    private String type;

    @Column(columnDefinition = "TEXT")
    private String blockTranslation;

    @Column(columnDefinition = "TEXT")
    private String contentJson;
}
