package com.relato.backend.model;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Converter
public class LessonContentBlocksConverter implements AttributeConverter<List<LessonContentBlock>, String> {

    private final ObjectMapper objectMapper = new ObjectMapper();

    @Override
    public String convertToDatabaseColumn(List<LessonContentBlock> contentBlocks) {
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
    public List<LessonContentBlock> convertToEntityAttribute(String dbData) {
        if (dbData == null) {
            return new ArrayList<>();
        }
        try {
            return objectMapper.readValue(
                    dbData,
                    objectMapper.getTypeFactory().constructCollectionType(List.class, LessonContentBlock.class)
            );
        } catch (IOException e) {
            throw new RuntimeException("Error converting JSON to LessonContentBlock list", e);
        }
    }
}
