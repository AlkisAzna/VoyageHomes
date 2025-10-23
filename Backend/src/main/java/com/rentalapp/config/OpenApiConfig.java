package com.rentalapp.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import io.swagger.v3.oas.models.servers.Server;
import io.swagger.v3.oas.models.Components;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

/**
 * OpenAPI (Swagger) Configuration
 * Provides comprehensive API documentation for VoyageHomes platform
 */
@Configuration
public class OpenApiConfig {

    @Value("${server.port:8080}")
    private String serverPort;

    @Bean
    public OpenAPI voyageHomesOpenAPI() {
        // Define JWT Security Scheme
        SecurityScheme securityScheme = new SecurityScheme()
            .type(SecurityScheme.Type.HTTP)
            .scheme("bearer")
            .bearerFormat("JWT")
            .name("JWT Authentication")
            .description("Enter JWT Bearer token in format: Bearer {token}");

        // Security requirement
        SecurityRequirement securityRequirement = new SecurityRequirement()
            .addList("Bearer Authentication");

        // Server configurations
        Server localServer = new Server()
            .url("http://localhost:" + serverPort)
            .description("Local Development Server");

        Server productionServer = new Server()
            .url("https://api.voyagehomes.com")
            .description("Production Server");

        // API Information
        Info apiInfo = new Info()
            .title("VoyageHomes API")
            .description("Comprehensive REST API for VoyageHomes rental property management platform.\n\n" +
                "## Features\n" +
                "- User authentication with JWT\n" +
                "- Property listing and management\n" +
                "- Booking and reservation system\n" +
                "- Property ratings and reviews\n" +
                "- Personalized recommendations (ML-based)\n" +
                "- Geographic search (country/state/city)\n" +
                "- Q&A messaging system\n" +
                "- Image upload with CDN integration\n\n" +
                "## Fault Tolerance\n" +
                "This API implements:\n" +
                "- Circuit Breaker pattern for external services\n" +
                "- Retry logic with exponential backoff\n" +
                "- Rate limiting (100 requests/second)\n" +
                "- Time limiting (5 seconds timeout)\n\n" +
                "## Authentication\n" +
                "Most endpoints require JWT authentication. Use the `/api/auth/signin` endpoint to obtain a token.")
            .version("1.0.0")
            .contact(new Contact()
                .name("VoyageHomes Team")
                .email("support@voyagehomes.com")
                .url("https://voyagehomes.com"))
            .license(new License()
                .name("Apache 2.0")
                .url("https://www.apache.org/licenses/LICENSE-2.0.html"));

        return new OpenAPI()
            .info(apiInfo)
            .servers(List.of(localServer, productionServer))
            .addSecurityItem(securityRequirement)
            .components(new Components()
                .addSecuritySchemes("Bearer Authentication", securityScheme));
    }
}
