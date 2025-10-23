# VoyageHomes Backend API

Modern, fault-tolerant Spring Boot 3.x application for rental property management.

## What's New (2025 Modernization)

This application has been comprehensively modernized with:

- **Spring Boot 3.5.5** with Java 21 support
- **Modern JWT** implementation (JJWT 0.12.5)
- **Spring Security 6.x** with SecurityFilterChain
- **Resilience4j** fault tolerance (Circuit Breaker, Retry, Rate Limiter)
- **Caffeine Caching** for performance optimization
- **Async Processing** for background tasks
- **Enhanced Exception Handling** with detailed error responses
- **Spring Boot Actuator** for monitoring and health checks
- **Comprehensive API Documentation** with OpenAPI 3.0

See [MODERNIZATION_SUMMARY.md](MODERNIZATION_SUMMARY.md) for detailed changes.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Configuration](#configuration)
- [API Documentation](#api-documentation)
- [Fault Tolerance](#fault-tolerance)
- [Security](#security)
- [Monitoring](#monitoring)
- [Development](#development)
- [Testing](#testing)
- [Deployment](#deployment)

---

## Features

### User Management
- User registration with email validation
- JWT-based authentication
- Role-based access control (ADMIN, HOST, TENANT)
- Password reset with OTP
- Profile management with image upload

### Property Management
- Property CRUD operations
- Multi-image upload with ImageKit CDN
- Geographic search (country/state/city)
- Availability calendar management
- Property ratings and reviews

### Booking System
- Real-time availability checking
- Reservation management
- Date range validation
- Slot-based booking system

### Recommendations
- Machine Learning-based collaborative filtering
- Matrix factorization algorithm
- Personalized property suggestions

### Messaging
- Property Q&A system
- User-to-user messaging
- Async email notifications

---

## Tech Stack

### Core Framework
- **Spring Boot:** 3.5.5
- **Java:** 21
- **Maven:** Build tool

### Spring Modules
- Spring Web (REST API)
- Spring Data JPA (Database)
- Spring Security (Authentication & Authorization)
- Spring Mail (Email)
- Spring Cache (Caching)
- Spring Boot Actuator (Monitoring)

### Database
- **MySQL** 8.0+
- **Hibernate** (JPA implementation)

### Security
- **JWT:** JJWT 0.12.5
- **BCrypt:** Password hashing (strength 12)

### Fault Tolerance
- **Resilience4j:** Circuit Breaker, Retry, Rate Limiter, Time Limiter

### Caching
- **Caffeine:** High-performance in-memory cache

### Documentation
- **SpringDoc OpenAPI:** API documentation
- **Swagger UI:** Interactive API testing

### External Services
- **ImageKit:** CDN for image storage
- **Country API:** Geographic data
- **Gmail SMTP:** Email delivery

---

## Prerequisites

### Required
- **Java 21** or higher
- **Maven 3.6.3** or higher
- **MySQL 8.0** or higher
- **Git**

### Optional
- **Docker** (for containerized deployment)
- **Postman** (for API testing)

---

## Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/voyagehomes.git
cd voyagehomes/Backend
```

### 2. Set Up Database

```sql
CREATE DATABASE rentalapp;
CREATE USER 'rentalapp_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON rentalapp.* TO 'rentalapp_user'@'localhost';
FLUSH PRIVILEGES;
```

### 3. Configure Environment Variables

```bash
# Copy example environment file
cp .env.example .env

# Edit .env with your actual values
nano .env
```

**Key variables to update:**
- `DB_PASSWORD` - Your MySQL password
- `JWT_SECRET` - Generate: `openssl rand -base64 64`
- `MAIL_PASSWORD` - Gmail app password
- `IMAGEKIT_PUBLIC_KEY` / `IMAGEKIT_PRIVATE_KEY` - ImageKit credentials

### 4. Build the Application

```bash
mvn clean install
```

### 5. Run the Application

```bash
mvn spring-boot:run
```

**Or run the JAR:**
```bash
java -jar target/rentalapp-0.0.1-SNAPSHOT.jar
```

### 6. Verify Installation

- **API Base URL:** http://localhost:8080
- **Swagger UI:** http://localhost:8080/swagger-ui.html
- **Health Check:** http://localhost:8080/actuator/health

---

## Configuration

### Database Configuration

```properties
# MySQL Connection
spring.datasource.url=jdbc:mysql://localhost:3306/rentalapp
spring.datasource.username=root
spring.datasource.password=your_password
```

### JWT Configuration

```properties
# JWT Settings (use strong secret in production!)
rentalapp.app.jwtSecret=your_64_character_secret_here
rentalapp.app.jwtExpirationMs=86400000  # 24 hours
```

### Email Configuration

```properties
# Gmail SMTP
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=your-email@gmail.com
spring.mail.password=your_app_password
```

### Resilience4j Configuration

Circuit breaker, retry, and rate limiter settings are in `application.properties`:

```properties
# Circuit Breaker
resilience4j.circuitbreaker.configs.default.failureRateThreshold=50
resilience4j.circuitbreaker.configs.default.waitDurationInOpenState=5s

# Retry
resilience4j.retry.configs.default.maxAttempts=3
resilience4j.retry.configs.default.waitDuration=1s

# Rate Limiter
resilience4j.ratelimiter.configs.default.limitForPeriod=50
resilience4j.ratelimiter.configs.default.limitRefreshPeriod=1s
```

---

## API Documentation

### Swagger UI
Interactive API documentation available at:
```
http://localhost:8080/swagger-ui.html
```

### OpenAPI JSON
Raw OpenAPI specification:
```
http://localhost:8080/api-docs
```

### Key Endpoints

#### Authentication
```
POST   /api/auth/signup          # Register new user
POST   /api/auth/signin          # Login
GET    /api/auth/username/exists/{username}
GET    /api/auth/email/exists/{email}
```

#### Properties
```
GET    /api/property             # List all properties
POST   /api/property             # Create property (HOST)
GET    /api/property/{id}        # Get property details
PUT    /api/property/{id}        # Update property (HOST)
DELETE /api/property/{id}        # Delete property (HOST)
POST   /api/property/{id}/rating # Rate property
```

#### Reservations
```
POST   /api/reservation          # Book property
GET    /api/reservation          # Get user bookings
PUT    /api/reservation/{id}     # Update reservation status
```

#### Recommendations
```
GET    /api/recommend/{userId}   # Get personalized recommendations
```

#### Geographic Data
```
GET    /api/country/all          # List countries
GET    /api/country/{country}/states
GET    /api/country/{country}/state/{state}/cities
```

---

## Fault Tolerance

### Circuit Breaker

Prevents cascading failures by failing fast when service is degraded:

```java
@CircuitBreaker(name = "imagekit", fallbackMethod = "uploadImageFallback")
public String uploadImage(MultipartFile file) {
    // Upload logic
}
```

**Monitoring:** `http://localhost:8080/actuator/circuitbreakers`

### Retry Pattern

Automatically retries failed operations with exponential backoff:

```java
@Retry(name = "emailService")
public void sendEmail(String to, String subject, String body) {
    // Email logic
}
```

### Rate Limiting

Prevents resource exhaustion:

```java
@RateLimiter(name = "default")
public List<Property> searchProperties(SearchCriteria criteria) {
    // Search logic
}
```

**Monitoring:** `http://localhost:8080/actuator/ratelimiters`

---

## Security

### Authentication Flow

1. **Register:** `POST /api/auth/signup`
2. **Login:** `POST /api/auth/signin` → Returns JWT token
3. **Use Token:** Add header: `Authorization: Bearer {token}`

### Password Security
- BCrypt hashing with strength 12
- Password reset via email OTP (15-minute validity)

### CORS Configuration
Configure allowed origins in `application.properties`:
```properties
app.cors.allowedOrigins=http://localhost:3000,https://yourdomain.com
```

### Role-Based Access Control

- **ADMIN:** Full access to all resources
- **HOST:** Can create/manage properties
- **TENANT:** Can book properties and rate them

---

## Monitoring

### Actuator Endpoints

```bash
# Health check
curl http://localhost:8080/actuator/health

# Application info
curl http://localhost:8080/actuator/info

# Metrics
curl http://localhost:8080/actuator/metrics

# Prometheus metrics
curl http://localhost:8080/actuator/prometheus
```

### Health Indicators
- Database connectivity
- Circuit breaker status
- Rate limiter status
- Custom business health checks

### Metrics Collection
- JVM metrics
- HTTP request metrics
- Database connection pool
- Cache statistics
- Resilience4j metrics

---

## Development

### Running in Development Mode

```bash
# With hot reload
mvn spring-boot:run

# With debug
mvn spring-boot:run -Dspring-boot.run.jvmArguments="-Xdebug -Xrunjdwp:transport=dt_socket,server=y,suspend=n,address=5005"
```

### Code Structure

```
Backend/
├── src/main/java/com/rentalapp/
│   ├── config/              # Configuration classes
│   ├── controller/          # REST controllers
│   ├── entity/              # JPA entities
│   ├── exception/           # Exception handling
│   ├── model/               # DTOs
│   ├── repository/          # Data access
│   ├── response/            # Response DTOs
│   ├── security/            # Security & JWT
│   ├── service/             # Business logic
│   └── util/                # Utility classes
├── src/main/resources/
│   ├── application.properties
│   └── logback-spring.xml
└── pom.xml
```

### Adding New Features

1. Create entity in `entity/`
2. Create repository in `repository/`
3. Create request/response DTOs in `model/` and `response/`
4. Implement business logic in `service/`
5. Create controller in `controller/`
6. Add exception handling if needed
7. Write tests

---

## Testing

### Run All Tests

```bash
mvn test
```

### Run Specific Test

```bash
mvn test -Dtest=UserServiceTest
```

### Test Coverage

```bash
mvn jacoco:report
# View report at: target/site/jacoco/index.html
```

### Integration Testing

```bash
mvn verify
```

---

## Deployment

### Production Checklist

- [ ] Generate strong JWT secret (64+ characters)
- [ ] Update database credentials
- [ ] Configure production CORS origins
- [ ] Set up production email credentials
- [ ] Configure ImageKit production keys
- [ ] Review actuator endpoint exposure
- [ ] Set logging levels appropriately
- [ ] Enable HTTPS/SSL
- [ ] Set up monitoring/alerting
- [ ] Configure backup strategy

### Environment Variables for Production

```bash
export DB_HOST=production-db.example.com
export DB_USERNAME=app_user
export DB_PASSWORD=<strong-password>
export JWT_SECRET=$(openssl rand -base64 64)
export MAIL_PASSWORD=<app-password>
export IMAGEKIT_PRIVATE_KEY=<production-key>
export SPRING_PROFILES_ACTIVE=prod
```

### Docker Deployment

```dockerfile
# Dockerfile (example)
FROM eclipse-temurin:21-jre
COPY target/rentalapp-0.0.1-SNAPSHOT.jar app.jar
ENTRYPOINT ["java","-jar","/app.jar"]
```

Build and run:
```bash
docker build -t voyagehomes-backend .
docker run -p 8080:8080 --env-file .env voyagehomes-backend
```

---

## License

Copyright © 2025 VoyageHomes Team. All rights reserved.

---

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## Support

- **Email:** support@voyagehomes.com
- **Documentation:** See `MODERNIZATION_SUMMARY.md` for technical details
- **Issues:** GitHub Issues

---

## Acknowledgments

- Spring Boot Team
- Resilience4j Project
- JJWT Library
- ImageKit
- OpenAPI/Swagger

---

**Built with Spring Boot 3.x and Java 21**
