package com.relato.backend.controller;

import com.relato.backend.repository.LessonRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class HealthController {

    private final LessonRepository lessonRepository;

    // We inject the repository to check if the DB connection is alive
    public HealthController(LessonRepository lessonRepository) {
        this.lessonRepository = lessonRepository;
    }

    // Mandatory endpoint for connection check: GET /api/health
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> healthCheck() {
        Map<String, String> response = new HashMap<>();

        try {
            // Attempt a simple database operation (count is efficient)
            lessonRepository.count();

            // If the count succeeds, the connection is open.
            response.put("status", "ok");
            response.put("message", "Conexión abierta / Database connection is open");
            return ResponseEntity.ok(response);

        } catch (Exception e) {
            // If the count fails, the database is inaccessible.
            response.put("status", "error");
            response.put("message", "Sin conexión con la DB / Database connection error");
            // Use 503 Service Unavailable to indicate external dependency failure
            return ResponseEntity.status(503).body(response);
        }
    }
}