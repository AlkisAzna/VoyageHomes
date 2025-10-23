# VoyageHomes

> A modern, full-stack rental property management platform built with Spring Boot 3.x and React 18

Welcome to VoyageHomes! This platform connects property owners with tenants, offering seamless property listings, smart recommendations, secure bookings, and real-time messaging. Whether you're looking to rent out your vacation home or find the perfect getaway, VoyageHomes has you covered.

---

## What Makes VoyageHomes Special?

- **Smart Recommendations**: Machine learning algorithms suggest properties based on your search history and preferences
- **Fault-Tolerant Architecture**: Built with modern resilience patterns (Circuit Breakers, Retry Logic, Rate Limiting)
- **Secure by Design**: JWT authentication, BCrypt password hashing, and role-based access control
- **Real-Time Availability**: Dynamic slot-based booking system prevents double bookings
- **CDN-Powered Images**: Lightning-fast image delivery via ImageKit
- **Mobile-Responsive**: Beautiful UI that works on all devices

---

## Key Features

### For Property Owners (Hosts)
- List properties with detailed descriptions and multiple photos
- Manage availability calendars with flexible slot booking
- Communicate directly with potential tenants
- Receive and respond to reviews
- Track property performance

### For Tenants
- Advanced search with filters (location, price, amenities, dates)
- AI-powered property recommendations
- Read reviews from previous guests
- Secure booking and reservation management
- Email notifications for booking updates
- Direct messaging with hosts

### For Everyone
- Secure authentication with password reset via email OTP
- Profile management with photo uploads
- Country/State/City geographic search
- Responsive design for desktop, tablet, and mobile

---

## Architecture Overview

```
VoyageHomes/
├── Backend/          # Spring Boot 3.x REST API
│   ├── Java 21
│   ├── Spring Security 6
│   ├── MySQL Database
│   ├── Resilience4j (fault tolerance)
│   ├── Caffeine Cache
│   └── JWT Authentication
│
└── Frontend/         # React 18 SPA
    ├── Material-UI 5
    ├── React Router 6
    ├── Axios (API client)
    ├── Leaflet Maps
    └── Bootstrap 5
```

---

## Quick Start Guide

### Prerequisites

**Backend:**
- Java 21+
- Maven 3.6.3+
- MySQL 8.0+

**Frontend:**
- Node.js 18 LTS (recommended)
- npm or yarn

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/voyagehomes.git
cd voyagehomes
```

### 2. Set Up the Backend

```bash
cd Backend

# Create database
mysql -u root -p
CREATE DATABASE rentalapp;
exit;

# Configure environment
cp .env.example .env
# Edit .env with your MySQL credentials and API keys

# Build and run
mvn clean install
mvn spring-boot:run
```

Backend will start on **http://localhost:8080**

### 3. Set Up the Frontend

```bash
cd Frontend

# Install dependencies
npm install --legacy-peer-deps

# Configure environment
cp .env.example .env
# Edit .env if you changed backend URL

# Start development server
npm start
```

Frontend will start on **http://localhost:3000**

### 4. Create Your First User

1. Open **http://localhost:3000** in your browser
2. Click **Sign Up** and create an account
3. Choose your role: **Host** (rent out properties) or **Tenant** (find properties)
4. Start exploring!

**Note:** The first user created with the email in `admin.email` property becomes an admin automatically.

---

## Documentation

### Detailed Guides

- **[Backend README](Backend/README.md)** - API documentation, configuration, deployment
- **[Frontend README](Frontend/README.md)** - Component structure, API integration, troubleshooting
- **[Modernization Summary](Backend/MODERNIZATION_SUMMARY.md)** - Technical details of the 2025 upgrade
- **[Migration Guide](Backend/MIGRATION_GUIDE.md)** - javax to jakarta migration guide
- **[Full Stack Modernization](FULL_STACK_MODERNIZATION.md)** - Complete upgrade documentation

### API Documentation

When the backend is running, visit:
- **Swagger UI**: http://localhost:8080/swagger-ui.html
- **OpenAPI JSON**: http://localhost:8080/api-docs

### Health & Monitoring

- **Health Check**: http://localhost:8080/actuator/health
- **Metrics**: http://localhost:8080/actuator/metrics
- **Circuit Breakers**: http://localhost:8080/actuator/circuitbreakers

---

## Technology Stack

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Spring Boot | 3.5.5 | Core framework |
| Java | 21 | Programming language |
| MySQL | 8.0+ | Database |
| JJWT | 0.12.5 | JWT tokens |
| Resilience4j | 2.2.0 | Fault tolerance |
| Caffeine | 3.1.8 | Caching |
| ImageKit | Latest | CDN for images |

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.3.1 | UI framework |
| Material-UI | 5.16.9 | Component library |
| React Router | 6.28.0 | Navigation |
| Axios | 1.7.9 | HTTP client |
| Leaflet | 1.9.4 | Interactive maps |
| Bootstrap | 5.3.3 | Grid system |

---

## Security Features

- **JWT Authentication**: Secure, stateless authentication with token expiration
- **BCrypt Password Hashing**: Industry-standard password security (strength 12)
- **Role-Based Access Control**: Admin, Host, and Tenant roles with distinct permissions
- **CORS Protection**: Configurable allowed origins
- **SQL Injection Prevention**: Parameterized queries via JPA
- **XSS Protection**: Input sanitization and validation
- **Email OTP**: Secure password reset with time-limited OTP (10 minutes)
- **Rate Limiting**: Prevent API abuse with request throttling

---

## User Interface Highlights

### Property Search
- **Advanced Filters**: Filter by location, price range, dates, amenities
- **Interactive Map**: View properties on OpenStreetMap
- **Sort Options**: By price, rating, or newest

### Property Details
- **Image Gallery**: Multiple high-quality photos via CDN
- **Availability Calendar**: Visual date picker for booking
- **Reviews & Ratings**: Aggregate ratings with detailed reviews
- **Host Information**: Contact host directly through messaging

### Booking Flow
1. Select dates on calendar
2. Specify number of guests
3. Review pricing breakdown
4. Confirm reservation
5. Receive email confirmation

---

## Machine Learning Features

### Collaborative Filtering

VoyageHomes uses **Matrix Factorization** (similar to Netflix's recommendation engine) to suggest properties:

- Analyzes user behavior (searches, bookings, ratings)
- Learns property preferences over time
- Suggests similar properties based on user patterns
- Falls back to location-based and popularity-based recommendations

The recommendation engine improves as more users interact with the platform!

---

## Configuration

### Required Environment Variables

**Backend (.env):**
```bash
# Database
DB_HOST=localhost
DB_PORT=3306
DB_NAME=rentalapp
DB_USERNAME=root
DB_PASSWORD=your_mysql_password

# JWT Secret (generate with: openssl rand -base64 64)
JWT_SECRET=your_secret_key_here
JWT_EXPIRATION_MS=86400000

# Email (Gmail)
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your_app_password

# ImageKit CDN
IMAGEKIT_PUBLIC_KEY=your_public_key
IMAGEKIT_PRIVATE_KEY=your_private_key
IMAGEKIT_URL=https://ik.imagekit.io/your_id
```

**Frontend (.env):**
```bash
REACT_APP_API_URL=http://localhost:8080/api
REACT_APP_NAME=VoyageHomes
REACT_APP_VERSION=1.0.0
```

---

## Testing

### Backend Tests
```bash
cd Backend
mvn test                    # Run all tests
mvn test -Dtest=UserServiceTest  # Run specific test
mvn jacoco:report          # Generate coverage report
```

### Frontend Tests
```bash
cd Frontend
npm test                   # Run tests in watch mode
npm test -- --coverage     # Generate coverage report
```

---

## Monitoring & Observability

### Actuator Endpoints

Spring Boot Actuator provides production-ready monitoring:

```bash
# Health check
curl http://localhost:8080/actuator/health

# Application metrics
curl http://localhost:8080/actuator/metrics

# Circuit breaker status
curl http://localhost:8080/actuator/circuitbreakers

# Rate limiter status
curl http://localhost:8080/actuator/ratelimiters
```

### Logging

Logs are configured with Logback and include:
- Request/Response logging
- SQL query logging (in dev)
- Exception stack traces
- Performance metrics

Log files: `Backend/logs/application.log`

---

## Deployment

### Production Checklist

- [ ] Generate strong JWT secret (64+ characters)
- [ ] Update database credentials
- [ ] Configure production CORS origins
- [ ] Set up SSL/TLS certificates
- [ ] Configure production email server
- [ ] Update ImageKit keys for production
- [ ] Review actuator endpoint exposure
- [ ] Set up database backups
- [ ] Configure monitoring/alerting
- [ ] Enable HTTPS on both frontend and backend

### Deployment Options

**Backend:**
- Traditional: JAR deployment on Linux/Windows server
- Docker: Containerized deployment
- Cloud: AWS Elastic Beanstalk, Google App Engine, Azure App Service

**Frontend:**
- Static Hosting: Netlify, Vercel, AWS S3 + CloudFront
- Docker: Nginx container
- Traditional: Build and serve with any web server

See individual README files for detailed deployment instructions.

---

## Suggestions for Future Improvements

The following features could enhance the platform:

### Payment Integration
- Integrate Stripe or PayPal for secure payments
- Support multiple currencies
- Automated refund processing
- Payment history and invoicing

### Real-Time Communication
- Implement WebSocket-based live chat
- Push notifications for booking updates
- Real-time availability updates
- Live support chat

### Mobile Applications
- Native iOS app with React Native
- Native Android app with React Native
- Push notifications for mobile users
- Offline mode for viewing saved properties

### Internationalization
- Multi-language support (i18n)
- Localized currency display
- Regional date/time formats
- Translated property descriptions

### Analytics Dashboard
- Host analytics (views, bookings, revenue)
- Tenant behavior analytics
- Property performance metrics
- Revenue forecasting

### Third-Party Integration
- Airbnb API integration
- Booking.com synchronization
- Calendar sync with Google Calendar
- Social media sharing

### Advanced Features
- Virtual property tours (360° images)
- Video property walkthroughs
- Advanced AI-based pricing recommendations
- Automated property verification
- Identity verification for users
- Insurance integration

---

## Contributing

We welcome contributions! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/AmazingFeature`
3. **Commit** your changes: `git commit -m 'Add some AmazingFeature'`
4. **Push** to the branch: `git push origin feature/AmazingFeature`
5. **Open** a Pull Request

### Development Guidelines

- Follow existing code style and conventions
- Write tests for new features
- Update documentation as needed
- Keep commits atomic and well-described
- Ensure all tests pass before submitting PR

---

## License

Copyright © 2025 VoyageHomes Team. All rights reserved.

This project is proprietary software. Unauthorized copying, modification, distribution, or use of this software, via any medium, is strictly prohibited.

---

## Team & Support

### Project Maintainers
- Lead Developer: [Your Name]
- Backend Team: Spring Boot specialists
- Frontend Team: React developers
- DevOps: Infrastructure engineers

### Get Help

- **Documentation**: Check README files in Backend/ and Frontend/
- **Bug Reports**: Open an issue on GitHub
- **Feature Requests**: Open an issue with the "enhancement" label
- **Security Issues**: Email security@voyagehomes.com
- **General Questions**: Discussions tab on GitHub

---

## Version History

### v2.0.0 (2025-01-15) - Modernization
- Full-featured property rental platform
- Spring Boot 3.x + React 18
- JWT authentication
- ML-based recommendations
- Fault-tolerant architecture
