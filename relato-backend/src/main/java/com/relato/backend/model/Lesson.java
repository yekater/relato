package com.relato.backend.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.Instant;
import java.util.List;

/**
 * Represents a single Lesson in the Relato LMS.
 */
@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Lesson {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // --- Core Metadata
    private String title;        // Lesson title (e.g., "Genitive Case")
    private String description;  // Brief lesson description

    @ElementCollection
    private List<String> tags;   // Tags for search (e.g., "A2", "Genitive")

    // New field for filtering lessons by a key preposition (e.g., "из")
    private String mainPreposition;

    @CreationTimestamp
    private Instant createdAt;

    @UpdateTimestamp
    private Instant updatedAt;

    // --- i18n Support
    private String subtitle; // Translation of the title

    @Lob
    private String explanationText; // Main explanation in Russian
    private String explanationTranslation; // Translation of explanation

    // --- Content Blocks
    @ElementCollection
    private List<LessonContentBlock> contentBlocks;

    // Enum for block types
    public enum BlockType {
        TEXT,
        IMAGE,
        FILL_BLANK_EXERCISE,
        DRAG_DROP_EXERCISE,
        DROPDOWN_EXERCISE
    }

    @Embeddable
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class LessonContentBlock {
        private int blockOrder;

        @Enumerated(EnumType.STRING)
        private BlockType type;

        // Stores content details (text, image URL, exercise JSON)
        @Lob
        private String contentJson;

        @Lob
        private String blockTranslation;
    }
}