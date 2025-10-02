package com.relato.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonSubTypes;
import com.fasterxml.jackson.annotation.JsonTypeInfo;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
public class Lesson {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    private String subtitle;

    @Column(columnDefinition = "TEXT")
    private String description;

    // Tags stored as a separate table
    @ElementCollection
    @CollectionTable(name = "lesson_tags", joinColumns = @JoinColumn(name = "lesson_id"))
    @Column(name = "tag")
    private List<String> tags = new ArrayList<>();

    // Explanation text
    @Column(columnDefinition = "TEXT")
    private String explanationText;

    // Translation of the explanation
    @Column(columnDefinition = "TEXT")
    private String explanationTranslation;

    // Content blocks stored as JSON
    @Column(columnDefinition = "TEXT")
    @Convert(converter = LessonContentBlocksConverter.class)
    private List<LessonContentBlock> contentBlocks = new ArrayList<>();

    private LocalDateTime createdAt = LocalDateTime.now();

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    // =========================================================
    // Content block wrapper
    // =========================================================
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class LessonContentBlock {
        private String type;

        @JsonIgnoreProperties(ignoreUnknown = true)
        private LessonBlockData data;
    }

    // =========================================================
    // Base interface for polymorphic content
    // =========================================================
    @JsonTypeInfo(
            use = JsonTypeInfo.Id.NAME,
            include = JsonTypeInfo.As.EXTERNAL_PROPERTY,
            property = "type",
            defaultImpl = TextBlockData.class
    )
    @JsonSubTypes({
            @JsonSubTypes.Type(value = TextBlockData.class, name = "text"),
            @JsonSubTypes.Type(value = ImageBlockData.class, name = "image"),
            @JsonSubTypes.Type(value = FillInTheBlankBlockData.class, name = "fill_in_the_blank")
    })
    public interface LessonBlockData {
    }

    // =========================================================
    // Specific block types
    // =========================================================
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class TextBlockData implements LessonBlockData {
        private String text;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ImageBlockData implements LessonBlockData {
        private String imageUrl;
        private String caption;
        private String width;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class FillInTheBlankBlockData implements LessonBlockData {
        private String text;
        private List<String> answers = new ArrayList<>();
        private String hint;
    }
}
