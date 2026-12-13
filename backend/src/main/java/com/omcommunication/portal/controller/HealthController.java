package com.omcommunication.portal.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * Deep health check for uptime monitors. Unlike /api/public/health (which only
 * proves the JVM is running), this round-trips to the database, so a monitor
 * pointed here alerts when customers' form submissions would actually fail.
 * Returns 503 with no internal details when the database is unreachable.
 */
@RestController
@RequestMapping("/api/public/health")
public class HealthController {

    private static final Logger log = LoggerFactory.getLogger(HealthController.class);

    private final JdbcTemplate jdbcTemplate;

    public HealthController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @GetMapping("/deep")
    public ResponseEntity<?> deepHealth() {
        long started = System.currentTimeMillis();
        try {
            jdbcTemplate.queryForObject("SELECT 1", Integer.class);
            return ResponseEntity.ok(Map.of(
                    "status", "UP",
                    "database", "UP",
                    "dbLatencyMs", System.currentTimeMillis() - started));
        } catch (Exception e) {
            log.error("[HEALTH] Database check failed: {}", e.getMessage());
            return ResponseEntity.status(503).body(Map.of("status", "DOWN", "database", "DOWN"));
        }
    }
}
