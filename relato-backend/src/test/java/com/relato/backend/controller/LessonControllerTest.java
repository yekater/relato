package com.relato.backend.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.relato.backend.model.Lesson;
import com.relato.backend.service.LessonService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(LessonController.class)
public class LessonControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private LessonService lessonService;

    @Autowired
    private ObjectMapper objectMapper;

    private Lesson lesson;

    @BeforeEach
    public void setup() {
        lesson = new Lesson(
                1L,
                "Title Example",
                "Subtitle Example",
                "Description Example",
                null, // no mainPreposition
                Collections.singletonList("tag1"),
                "Explanation text",
                "Explanation translation",
                Collections.emptyList(),
                LocalDateTime.now(),
                LocalDateTime.now()
        );
    }

    @Test
    public void createLesson_Success() throws Exception {
        Mockito.when(lessonService.createLesson(any(Lesson.class))).thenReturn(lesson);

        mockMvc.perform(post("/lessons")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(lesson)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("Title Example"));
    }

    @Test
    public void getLesson_Success() throws Exception {
        Mockito.when(lessonService.getLessonById(anyLong())).thenReturn(Optional.of(lesson));

        mockMvc.perform(get("/lessons/{id}", 1L))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("Title Example"));
    }

    @Test
    public void updateLesson_Success() throws Exception {
        Mockito.when(lessonService.updateLesson(anyLong(), any(Lesson.class))).thenReturn(Optional.of(lesson));

        mockMvc.perform(put("/lessons/{id}", 1L)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(lesson)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("Title Example"));
    }

    @Test
    public void deleteLesson_Success() throws Exception {
        Mockito.when(lessonService.deleteLesson(anyLong())).thenReturn(true);

        mockMvc.perform(delete("/lessons/{id}", 1L))
                .andExpect(status().isOk());
    }

    @Test
    public void getAllLessons_SearchAndPagination() throws Exception {
        Mockito.when(lessonService.getAllLessons(1, 10, "Title")).thenReturn(
                new com.relato.backend.dto.LessonListResponse(
                        Collections.singletonList(lesson),
                        new com.relato.backend.dto.LessonListResponse.Meta(1, 10, 1, 1)
                )
        );

        mockMvc.perform(get("/lessons")
                        .param("page", "1")
                        .param("pageSize", "10")
                        .param("search", "Title"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.lessons[0].title").value("Title Example"));
    }
}
