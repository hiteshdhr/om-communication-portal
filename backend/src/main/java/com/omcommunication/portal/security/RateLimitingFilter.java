package com.omcommunication.portal.security;

import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import io.github.bucket4j.Refill;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.time.Duration;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Component
public class RateLimitingFilter extends OncePerRequestFilter {

    // Buckets idle this long have fully refilled under every policy below, so
    // dropping them is invisible to clients and keeps memory bounded.
    private static final long IDLE_EVICT_MS = Duration.ofMinutes(20).toMillis();
    private static final long SWEEP_EVERY_MS = Duration.ofMinutes(5).toMillis();

    private record Entry(Bucket bucket, AtomicLong lastSeen) {}

    // Separate caches for different rate limit policies
    private final Map<String, Entry> publicApiCache = new ConcurrentHashMap<>();
    private final Map<String, Entry> loginCache = new ConcurrentHashMap<>();
    private final Map<String, Entry> trackingCache = new ConcurrentHashMap<>();
    private final AtomicLong lastSweep = new AtomicLong(System.currentTimeMillis());

    /**
     * Number of trusted reverse proxies between the client and this app.
     * Railway terminates TLS and adds exactly one hop, so the default is 1.
     * Set APP_TRUSTED_PROXY_COUNT to match the real deployment topology.
     */
    @Value("${app.trusted-proxy-count:1}")
    private int trustedProxyCount;

    /**
     * Extract the client IP from X-Forwarded-For in a spoof-resistant way.
     *
     * X-Forwarded-For grows left→right as each proxy APPENDS the address it
     * received the request from, so the right-most entries are the ones added by
     * OUR trusted proxies and the left-most entries are attacker-controllable.
     * We therefore count `trustedProxyCount` hops in from the right rather than
     * blindly trusting the first entry (which a client can forge to rotate past
     * the rate limit). Falls back to getRemoteAddr() when the header is absent.
     */
    private String extractClientIp(HttpServletRequest request) {
        String xForwardedFor = request.getHeader("X-Forwarded-For");
        if (xForwardedFor != null && !xForwardedFor.isBlank()) {
            String[] parts = xForwardedFor.split(",");
            int idx = parts.length - Math.max(1, trustedProxyCount);
            if (idx < 0) idx = 0;
            String ip = parts[idx].trim();
            if (!ip.isEmpty()) return ip;
        }
        return request.getRemoteAddr();
    }

    private static Bucket newBucket(int tokens, Duration period) {
        Bandwidth limit = Bandwidth.classic(tokens, Refill.intervally(tokens, period));
        return Bucket.builder().addLimit(limit).build();
    }

    private Bucket resolve(Map<String, Entry> cache, String ip, int tokens, Duration period) {
        Entry entry = cache.computeIfAbsent(ip, k -> new Entry(newBucket(tokens, period), new AtomicLong()));
        entry.lastSeen().set(System.currentTimeMillis());
        return entry.bucket();
    }

    private void sweepIdleBuckets() {
        long now = System.currentTimeMillis();
        long last = lastSweep.get();
        if (now - last < SWEEP_EVERY_MS || !lastSweep.compareAndSet(last, now)) return;
        for (Map<String, Entry> cache : List.of(publicApiCache, loginCache, trackingCache)) {
            cache.values().removeIf(e -> now - e.lastSeen().get() > IDLE_EVICT_MS);
        }
    }

    private static boolean isTrackingLookup(String uri, String method) {
        return "GET".equalsIgnoreCase(method)
                && (uri.startsWith("/api/public/tickets/track/") || uri.startsWith("/api/public/inquiries/track/"));
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {

        String uri = request.getRequestURI();
        String method = request.getMethod();

        // Rate-limit login endpoint (brute-force protection)
        boolean isLoginEndpoint = "/api/auth/login".equals(uri) && "POST".equalsIgnoreCase(method);

        // Rate-limit public mutating endpoints
        boolean isPublicMutatingEndpoint =
                (uri.startsWith("/api/public") || uri.startsWith("/api/v1/public"))
                && ("POST".equalsIgnoreCase(method) || "PUT".equalsIgnoreCase(method));

        sweepIdleBuckets();

        if (isLoginEndpoint) {
            // Login: 15 attempts per 15 minutes per IP (brute-force protection)
            Bucket bucket = resolve(loginCache, extractClientIp(request), 15, Duration.ofMinutes(15));
            if (!bucket.tryConsume(1)) {
                sendRateLimitResponse(response, 900, "Too many login attempts. Please wait 15 minutes before trying again.");
                return;
            }
        } else if (isPublicMutatingEndpoint) {
            // Public form submissions: 5 per minute per IP
            Bucket bucket = resolve(publicApiCache, extractClientIp(request), 5, Duration.ofMinutes(1));
            if (!bucket.tryConsume(1)) {
                sendRateLimitResponse(response, 60, "Too many requests. Please wait a moment before trying again.");
                return;
            }
        } else if (isTrackingLookup(uri, method)) {
            // Ticket / request status lookups: 20 per minute per IP (stops number guessing)
            Bucket bucket = resolve(trackingCache, extractClientIp(request), 20, Duration.ofMinutes(1));
            if (!bucket.tryConsume(1)) {
                sendRateLimitResponse(response, 60, "Too many lookups. Please wait a minute and try again.");
                return;
            }
        }
        filterChain.doFilter(request, response);
    }

    private void sendRateLimitResponse(HttpServletResponse response, int retryAfterSeconds, String message)
            throws IOException {
        response.setStatus(HttpStatus.TOO_MANY_REQUESTS.value());
        response.setHeader("Retry-After", String.valueOf(retryAfterSeconds));
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        response.getWriter().write("{\"error\": \"" + message + "\"}");
    }
}
