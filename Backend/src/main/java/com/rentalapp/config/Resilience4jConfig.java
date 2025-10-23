package com.rentalapp.config;

import io.github.resilience4j.circuitbreaker.CircuitBreakerConfig;
import io.github.resilience4j.circuitbreaker.CircuitBreakerRegistry;
import io.github.resilience4j.ratelimiter.RateLimiterConfig;
import io.github.resilience4j.ratelimiter.RateLimiterRegistry;
import io.github.resilience4j.retry.RetryConfig;
import io.github.resilience4j.retry.RetryRegistry;
import io.github.resilience4j.timelimiter.TimeLimiterConfig;
import io.github.resilience4j.timelimiter.TimeLimiterRegistry;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.Duration;

/**
 * Resilience4j Configuration for Fault Tolerance
 * Provides circuit breaker, retry, rate limiter, and time limiter patterns
 */
@Configuration
public class Resilience4jConfig {

    private static final Logger logger = LoggerFactory.getLogger(Resilience4jConfig.class);

    /**
     * Circuit Breaker Configuration
     * Prevents cascading failures by failing fast when service is unavailable
     */
    @Bean
    public CircuitBreakerRegistry circuitBreakerRegistry() {
        CircuitBreakerConfig config = CircuitBreakerConfig.custom()
            .failureRateThreshold(50)                   // Open circuit if 50% of calls fail
            .slowCallRateThreshold(50)                  // Consider slow calls in failure rate
            .slowCallDurationThreshold(Duration.ofSeconds(3)) // Calls slower than 3s are "slow"
            .waitDurationInOpenState(Duration.ofSeconds(30))  // Wait 30s before half-open
            .permittedNumberOfCallsInHalfOpenState(5)   // Test with 5 calls in half-open
            .minimumNumberOfCalls(10)                   // Need 10 calls to calculate rate
            .slidingWindowSize(20)                      // Use last 20 calls for calculation
            .automaticTransitionFromOpenToHalfOpenEnabled(true)
            .build();

        logger.info("Circuit Breaker configured with failure threshold: 50%, sliding window: 20");
        return CircuitBreakerRegistry.of(config);
    }

    /**
     * Retry Configuration
     * Automatically retries failed operations with exponential backoff
     */
    @Bean
    public RetryRegistry retryRegistry() {
        RetryConfig config = RetryConfig.custom()
            .maxAttempts(3)                             // Maximum 3 retry attempts
            .waitDuration(Duration.ofSeconds(1))        // Initial wait 1 second
            .retryExceptions(Exception.class)           // Retry on any exception
            .build();

        logger.info("Retry configured with max attempts: 3, initial wait: 1s");
        return RetryRegistry.of(config);
    }

    /**
     * Rate Limiter Configuration
     * Prevents resource exhaustion by limiting request rate
     */
    @Bean
    public RateLimiterRegistry rateLimiterRegistry() {
        RateLimiterConfig config = RateLimiterConfig.custom()
            .limitForPeriod(100)                        // Allow 100 calls
            .limitRefreshPeriod(Duration.ofSeconds(1))  // Per 1 second
            .timeoutDuration(Duration.ofSeconds(5))     // Wait max 5s for permission
            .build();

        logger.info("Rate Limiter configured with limit: 100 calls/second");
        return RateLimiterRegistry.of(config);
    }

    /**
     * Time Limiter Configuration
     * Prevents long-running operations from blocking resources
     */
    @Bean
    public TimeLimiterRegistry timeLimiterRegistry() {
        TimeLimiterConfig config = TimeLimiterConfig.custom()
            .timeoutDuration(Duration.ofSeconds(5))     // Timeout after 5 seconds
            .cancelRunningFuture(true)                  // Cancel if timeout occurs
            .build();

        logger.info("Time Limiter configured with timeout: 5 seconds");
        return TimeLimiterRegistry.of(config);
    }
}
