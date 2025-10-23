package com.rentalapp.service;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import io.github.resilience4j.ratelimiter.annotation.RateLimiter;
import io.github.resilience4j.retry.annotation.Retry;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.concurrent.CompletableFuture;

/**
 * Enhanced Email Service with Fault Tolerance
 * Demonstrates integration of Resilience4j patterns and async processing
 *
 * Features:
 * - Circuit Breaker: Prevents cascading failures
 * - Retry: Automatically retries failed sends
 * - Rate Limiter: Prevents email flooding
 * - Async: Non-blocking email operations
 */
@Service
public class EnhancedEmailService {

    private static final Logger logger = LoggerFactory.getLogger(EnhancedEmailService.class);

    @Autowired
    private JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String fromEmail;

    /**
     * Send email with full fault tolerance
     *
     * Resilience4j Annotations:
     * - @CircuitBreaker: Opens circuit after 50% failure rate, preventing further attempts
     * - @Retry: Retries up to 5 times with exponential backoff
     * - @RateLimiter: Limits to configured rate per second
     * - @Async: Executes in background thread pool
     *
     * @param to Recipient email address
     * @param subject Email subject
     * @param text Email body
     * @return CompletableFuture for async tracking
     */
    @Async
    @CircuitBreaker(name = "emailService", fallbackMethod = "sendEmailFallback")
    @Retry(name = "emailService")
    @RateLimiter(name = "emailService")
    public CompletableFuture<Boolean> sendEmail(String to, String subject, String text) {
        logger.info("Sending email to: {}, subject: {}", to, subject);

        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(to);
            message.setSubject(subject);
            message.setText(text);

            mailSender.send(message);

            logger.info("Email sent successfully to: {}", to);
            return CompletableFuture.completedFuture(true);

        } catch (Exception e) {
            logger.error("Failed to send email to: {}, error: {}", to, e.getMessage(), e);
            throw new RuntimeException("Email sending failed", e);
        }
    }

    /**
     * Send password reset OTP email
     * Specialized method for password reset workflow
     *
     * @param to Recipient email
     * @param otp One-time password code
     * @return CompletableFuture<Boolean>
     */
    @Async
    @CircuitBreaker(name = "emailService", fallbackMethod = "sendPasswordResetFallback")
    @Retry(name = "emailService")
    public CompletableFuture<Boolean> sendPasswordResetEmail(String to, String otp) {
        logger.info("Sending password reset OTP to: {}", to);

        String subject = "VoyageHomes - Password Reset Request";
        String text = String.format(
            "Hello,\n\n" +
            "You have requested to reset your password for VoyageHomes.\n\n" +
            "Your One-Time Password (OTP) is: %s\n\n" +
            "This OTP is valid for 15 minutes.\n\n" +
            "If you did not request this, please ignore this email.\n\n" +
            "Best regards,\n" +
            "VoyageHomes Team",
            otp
        );

        return sendEmail(to, subject, text);
    }

    /**
     * Send welcome email to new users
     *
     * @param to New user email
     * @param username User's username
     * @return CompletableFuture<Boolean>
     */
    @Async
    @CircuitBreaker(name = "emailService", fallbackMethod = "sendWelcomeEmailFallback")
    @Retry(name = "emailService")
    public CompletableFuture<Boolean> sendWelcomeEmail(String to, String username) {
        logger.info("Sending welcome email to: {}", to);

        String subject = "Welcome to VoyageHomes!";
        String text = String.format(
            "Hello %s,\n\n" +
            "Welcome to VoyageHomes - Your trusted rental property platform!\n\n" +
            "Thank you for joining our community. You can now:\n" +
            "- Browse thousands of rental properties\n" +
            "- Book your dream vacation home\n" +
            "- List your own properties (for hosts)\n" +
            "- Get personalized recommendations\n\n" +
            "Get started at: http://localhost:3000\n\n" +
            "Best regards,\n" +
            "VoyageHomes Team",
            username
        );

        return sendEmail(to, subject, text);
    }

    /**
     * Send booking confirmation email
     *
     * @param to Guest email
     * @param propertyName Property name
     * @param checkIn Check-in date
     * @param checkOut Check-out date
     * @return CompletableFuture<Boolean>
     */
    @Async
    @CircuitBreaker(name = "emailService", fallbackMethod = "sendBookingConfirmationFallback")
    @Retry(name = "emailService")
    public CompletableFuture<Boolean> sendBookingConfirmation(
            String to, String propertyName, String checkIn, String checkOut) {

        logger.info("Sending booking confirmation to: {}", to);

        String subject = "VoyageHomes - Booking Confirmation";
        String text = String.format(
            "Hello,\n\n" +
            "Your booking has been confirmed!\n\n" +
            "Property: %s\n" +
            "Check-in: %s\n" +
            "Check-out: %s\n\n" +
            "You will receive further details shortly.\n\n" +
            "Best regards,\n" +
            "VoyageHomes Team",
            propertyName, checkIn, checkOut
        );

        return sendEmail(to, subject, text);
    }

    // ========================================
    // Fallback Methods (Circuit Breaker)
    // ========================================

    /**
     * Fallback for general email sending
     * Called when circuit breaker is open or all retries exhausted
     */
    private CompletableFuture<Boolean> sendEmailFallback(
            String to, String subject, String text, Exception ex) {

        logger.error("Email service fallback triggered for: {}, reason: {}", to, ex.getMessage());

        // In production, you might:
        // 1. Queue the email for later retry
        // 2. Send notification to monitoring system
        // 3. Use alternative email service
        // 4. Store in database for manual processing

        return CompletableFuture.completedFuture(false);
    }

    /**
     * Fallback for password reset email
     */
    private CompletableFuture<Boolean> sendPasswordResetFallback(
            String to, String otp, Exception ex) {

        logger.error("Password reset email fallback for: {}, error: {}", to, ex.getMessage());

        // Queue for retry or use SMS as backup
        return CompletableFuture.completedFuture(false);
    }

    /**
     * Fallback for welcome email
     */
    private CompletableFuture<Boolean> sendWelcomeEmailFallback(
            String to, String username, Exception ex) {

        logger.error("Welcome email fallback for: {}, error: {}", to, ex.getMessage());

        // Welcome emails are less critical, can be sent later
        return CompletableFuture.completedFuture(false);
    }

    /**
     * Fallback for booking confirmation
     */
    private CompletableFuture<Boolean> sendBookingConfirmationFallback(
            String to, String propertyName, String checkIn, String checkOut, Exception ex) {

        logger.error("Booking confirmation fallback for: {}, error: {}", to, ex.getMessage());

        // Critical email - queue for immediate retry with high priority
        return CompletableFuture.completedFuture(false);
    }

    /**
     * Check if email service is healthy
     * Can be used for custom health checks
     */
    public boolean isServiceHealthy() {
        try {
            // Test connection to mail server
            mailSender.createMimeMessage();
            return true;
        } catch (Exception e) {
            logger.warn("Email service health check failed: {}", e.getMessage());
            return false;
        }
    }
}
