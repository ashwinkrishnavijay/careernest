package com.careernest.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.Map;

@RestController
public class HealthController {
    @GetMapping({"/", "/api", "/api/"})
    public ResponseEntity<Map<String, Object>> index() {
        return ResponseEntity.ok(Map.of(
                "app", "CareerNest API",
                "version", "1.0.0",
                "health", "/api/health",
                "jobs", "/api/jobs",
                "documentation", "/swagger-ui/index.html"
        ));
    }

    @GetMapping("/api/health")
    public ResponseEntity<Map<String, Object>> health() {
        return ResponseEntity.ok(Map.of(
                "status", "UP",
                "app", "CareerNest API",
                "version", "1.0.0",
                "timestamp", System.currentTimeMillis()
        ));
    }
}
