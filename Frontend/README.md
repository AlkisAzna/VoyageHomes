# VoyageHomes Frontend

Modern React application for the VoyageHomes rental property platform.

---

## Quick Start

### Prerequisites
- **Node.js 18 LTS** (recommended) or 16+
- npm or yarn

### Install Dependencies

```bash
npm install --legacy-peer-deps
```

### Start Development Server

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

### `npm start`
Runs the app in development mode on port 3000.

### `npm run build`
Builds the app for production to the `build` folder.

### `npm test`
Launches the test runner.

### `npm run lint`
Runs ESLint to check code quality.

### `npm run format`
Formats code using Prettier.

---

## Environment Configuration

### Development Setup

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Update backend API URL if needed:
   ```bash
   REACT_APP_API_URL=http://localhost:8080/api
   ```

### Production Setup

Create `.env.production`:
```bash
REACT_APP_API_URL=https://api.voyagehomes.com/api
GENERATE_SOURCEMAP=false
```

---

## Key Features

- **Modern React 18.3** with hooks
- **Material-UI 5.16** components
- **React Router 6.28** for navigation
- **Axios 1.7.9** with interceptors
- **React Hook Form 7.54** for forms
- **Leaflet Maps** for property locations
- **Bootstrap 5.3** for responsive grid
- **JWT Authentication** with automatic token management

---

## Project Structure

```
Frontend/
├── public/
│   └── index.html
├── src/
│   ├── common/
│   │   ├── header/
│   │   │   ├── Header.js
│   │   │   └── ThemeContext.tsx
│   │   └── pagination.js
│   ├── screens/
│   │   ├── login/Login.js
│   │   ├── register/Register.js
│   │   ├── Home/dashboard.js
│   │   ├── Property/
│   │   │   ├── property.js
│   │   │   ├── addProperty.js
│   │   │   ├── editProperty.js
│   │   │   ├── viewProperty.js
│   │   │   └── OpenStreetMaps.js
│   │   ├── Reservation/Reserve.js
│   │   ├── messages/Message.js
│   │   ├── profile/Profile.js
│   │   ├── Search/Search.js
│   │   ├── slot/ViewSlots.js
│   │   └── Usermgmt/Usermgmt.js
│   ├── util/
│   │   └── apiCalls.js
│   ├── index.js
│   └── index.css
├── .env (your local config)
├── .env.example (template)
├── package.json
└── README.md
```

---

## Troubleshooting

### Issue: `npm install` fails

**Solution:**
```bash
npm install --legacy-peer-deps
```

### Issue: Build fails with Node 22

**Solution:** Use Node 18 LTS
```bash
nvm use 18
npm install --legacy-peer-deps
npm start
```

### Issue: API calls return 401

**Cause:** Backend not running or token expired

**Solution:**
1. Start backend: `cd Backend && mvn spring-boot:run`
2. Login again to get new token

### Issue: CORS errors

**Solution:** Backend proxy is configured in `package.json`:
```json
"proxy": "http://localhost:8080"
```

Make sure backend is running on port 8080.

---

## Authentication Flow

1. **Login**
   ```javascript
   import { loginUser } from './util/apiCalls';

   loginUser(username, password)
     .then(response => {
       localStorage.setItem('token', response.data.token);
       localStorage.setItem('userId', response.data.id);
       localStorage.setItem('role', response.data.role);
     });
   ```

2. **Authenticated Requests**
   - Token automatically added by Axios interceptor
   - No manual header management needed
   - Automatic redirect on 401 (session expired)

3. **Logout**
   ```javascript
   import { logoutUser } from './util/apiCalls';

   logoutUser(userId)
     .then(() => {
       // localStorage automatically cleared
       // Redirected to login page
     });
   ```

---

## API Documentation

### Backend API
When backend is running, visit:
- **Swagger UI:** http://localhost:8080/swagger-ui.html
- **API Docs:** http://localhost:8080/api-docs

### API Client Reference
See `src/util/apiCalls.js` for all available API methods.

**Example Usage:**
```javascript
import {
  getAllProperties,
  getPropertyById,
  bookingByUserProperty
} from './util/apiCalls';

// Get all properties
getAllProperties()
  .then(response => console.log(response.data));

// Book a property
bookingByUserProperty(propertyId, checkIn, checkOut, persons)
  .then(response => console.log('Booking successful'))
  .catch(error => console.error('Booking failed'));
```

---

## Tech Stack

### Core
- React 18.3.1
- React Router DOM 6.28.0
- Axios 1.7.9

### UI Components
- Material-UI 5.16.9
- Bootstrap 5.3.3
- React Icons 5.3.0

### Forms & Validation
- React Hook Form 7.54.0
- React Select 5.8.3

### Maps & Location
- Leaflet 1.9.4
- React Leaflet 4.2.1

### Utilities
- Moment.js 2.30.1
- date-fns 2.30.0
- dayjs 1.11.13

### Notifications
- React Toastify 10.0.6

---

## Integration with Backend

### API Base URL
Configured via environment variable:
```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';
```

### Authentication Header
Modern JWT format:
```javascript
Authorization: Bearer <token>
```

### Automatic Error Handling
- **401 Unauthorized:** Auto-logout and redirect
- **429 Too Many Requests:** Rate limit warning
- **503 Service Unavailable:** Circuit breaker warning

---

## Performance Tips

1. **Use Production Build**
   ```bash
   npm run build
   serve -s build
   ```

2. **Enable Compression**
   - Backend already has gzip enabled
   - Frontend build is optimized

3. **Lazy Load Components**
   ```javascript
   const Dashboard = React.lazy(() => import('./screens/Home/dashboard'));
   ```

4. **Cache Images**
   - Images served via ImageKit CDN
   - Browser caching enabled

---

## Testing

### Run Tests
```bash
npm test
```

### Test Coverage
```bash
npm test -- --coverage
```

---

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `REACT_APP_API_URL` | Backend API URL | `http://localhost:8080/api` |
| `REACT_APP_NAME` | App name | `VoyageHomes` |
| `REACT_APP_VERSION` | App version | `1.0.0` |
| `REACT_APP_ENABLE_MAPS` | Enable maps | `true` |
| `REACT_APP_ENABLE_RECOMMENDATIONS` | Enable ML recommendations | `true` |

---

## Deployment

### Build for Production
```bash
npm run build
```

---

## Learn More

- [React Documentation](https://react.dev/)
- [Material-UI Documentation](https://mui.com/)
- [React Router Documentation](https://reactrouter.com/)
- [Axios Documentation](https://axios-http.com/)

---

## Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/AmazingFeature`
3. Commit changes: `git commit -m 'Add AmazingFeature'`
4. Push to branch: `git push origin feature/AmazingFeature`
5. Open Pull Request

---

## Support

For issues and questions:
1. Check `FRONTEND_MODERNIZATION.md` for detailed info
2. Check backend README for API documentation
3. Open an issue on GitHub

---

**Version:** 2.0.0
**Last Updated:** 2025-01-15
**Status:** Ready
