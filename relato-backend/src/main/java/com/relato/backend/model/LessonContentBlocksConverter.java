package com.relato.backend.model;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Converter
public class LessonContentBlocksConverter implements AttributeConverter<List<Lesson.LessonContentBlock>, String> {

    private final ObjectMapper objectMapper = new ObjectMapper();

    @Override
    public String convertToDatabaseColumn(List<Lesson.LessonContentBlock> contentBlocks) {
        if (contentBlocks == null || contentBlocks.isEmpty()) {
            return "[]";
        }
        try {
            return objectMapper.writeValueAsString(contentBlocks);
        } catch (JsonProcessingException e) {
            throw new RuntimeException("Error converting LessonContentBlock list to JSON", e);
        }
    }

    @Override
    public List<Lesson.LessonContentBlock> convertToEntityAttribute(String dbData) {
        if (dbData == null || dbData.isBlank()) {
            return new ArrayList<>();
        }
        try {
            return objectMapper.readValue(dbData,
                    objectMapper.getTypeFactory().constructCollectionType(List.class, Lesson.LessonContentBlock.class));
        } catch (IOException e) {
            throw new RuntimeException("Error converting JSON to LessonContentBlock list", e);
        }
    }
}
