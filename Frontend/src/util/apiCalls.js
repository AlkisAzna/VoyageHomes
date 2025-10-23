/**
 * VoyageHomes API Client
 * Centralized API calls for the frontend application
 * Aligned with Spring Boot 3.x backend
 */
import axios from "axios";

// Backend API base URL - use environment variable or default
const BACKEND_APP_URL = process.env.REACT_APP_API_URL || "http://localhost:8080/api";

/**
 * Get authentication headers with JWT token
 * Uses proper Authorization: Bearer format for Spring Security 6.x
 */
const getAuthHeaders = () => ({
  "Authorization": `Bearer ${localStorage.getItem('token')}`,
  "Content-Type": "application/json"
});

/**
 * Get multipart form data headers with JWT token
 */
const getMultipartAuthHeaders = () => ({
  "Authorization": `Bearer ${localStorage.getItem('token')}`,
  "Content-Type": "multipart/form-data"
});

/**
 * Axios instance with default configuration
 * Includes interceptors for error handling and token refresh
 */
const apiClient = axios.create({
  baseURL: BACKEND_APP_URL,
  timeout: 30000, // 30 seconds
  headers: {
    "Content-Type": "application/json"
  }
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - token expired or invalid
      console.warn('Session expired. Please login again.');
      localStorage.removeItem('token');
      localStorage.removeItem('userId');
      localStorage.removeItem('role');
      // Redirect to login page
      window.location.href = '/login';
    } else if (error.response?.status === 429) {
      // Rate limit exceeded
      console.warn('Too many requests. Please slow down.');
    } else if (error.response?.status === 503) {
      // Service unavailable (circuit breaker open)
      console.warn('Service temporarily unavailable. Please try again later.');
    }
    return Promise.reject(error);
  }
);

// ========================================
// Authentication APIs
// ========================================

/**
 * Login user with username and password
 * Returns JWT token on success
 */
export const loginUser = (username, password) => {
  return apiClient.post("/auth/signin", {
    userName: username,
    password: password
  });
};

/**
 * Register new user
 * Accepts FormData with user details and profile picture
 */
export const registerUser = (formData) => {
  return apiClient.post("/auth/signup", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
};

/**
 * Logout user (if backend implements logout endpoint)
 */
export const logoutUser = (userId) => {
  console.log("Logging out user: " + userId);
  // Clear local storage
  localStorage.removeItem('token');
  localStorage.removeItem('userId');
  localStorage.removeItem('role');

  // If backend has logout endpoint, uncomment:
  // return apiClient.post(`/auth/signout/${userId}`);
  return Promise.resolve();
};

/**
 * Check if username already exists
 */
export const isUserNameAlreadyExists = (username) => {
  return apiClient.get(`/auth/username/exists/${username}`);
};

/**
 * Check if email already exists
 */
export const isEmailAlreadyExists = (email) => {
  return apiClient.get(`/auth/email/exists/${email}`);
};

// ========================================
// Property APIs
// ========================================

/**
 * Get all properties
 */
export const getAllProperties = () => {
  return apiClient.get("/property");
};

/**
 * Search properties with filters
 */
export const searchProperty = (searchData) => {
  const url = searchData ? `/property/search?${searchData}` : "/property/search";
  return apiClient.get(url);
};

/**
 * Get properties owned by current user (HOST)
 */
export const getMyProperty = () => {
  const userId = localStorage.getItem("userId");
  return apiClient.get(`/property/myproperty/${userId}`);
};

/**
 * Get property by ID
 */
export const getPropertyById = (id) => {
  return apiClient.get(`/property/${id}`);
};

/**
 * Get property with booked dates
 */
export const getPropertyNAslotsById = (id) => {
  return apiClient.get(`/property/booked-date/${id}`);
};

/**
 * Add new property
 * Accepts FormData with property details and images
 */
export const addProperty = (formData) => {
  return apiClient.post("/property", formData, {
    headers: getMultipartAuthHeaders()
  });
};

/**
 * Edit existing property
 */
export const editProperty = (formData, id) => {
  const userId = localStorage.getItem("userId");
  return apiClient.put(`/property/${id}/${userId}`, formData, {
    headers: getMultipartAuthHeaders()
  });
};

/**
 * Delete property
 */
export const deleteProperty = (propertyId) => {
  const userId = localStorage.getItem("userId");
  return apiClient.delete(`/property/${propertyId}/${userId}`);
};

/**
 * Delete property image
 */
export const deletePropertyImages = (imageId, propertyId) => {
  const userId = localStorage.getItem("userId");
  return apiClient.delete(`/property/${imageId}/${propertyId}/${userId}`);
};

/**
 * Save property rating/review
 */
export const saveReview = (rating, review, propertyId) => {
  return apiClient.post("/property/ratings", {
    rating: rating,
    propertyId: propertyId,
    review: review,
    userId: localStorage.getItem("userId")
  });
};

// ========================================
// Property Slots APIs
// ========================================

/**
 * Get all slots for a property
 */
export const getAllSlotsByProperty = (id) => {
  return apiClient.get(`/property/slots/${id}`);
};

/**
 * Add available slots/dates for a property
 */
export const addSlots = (propertyId, range) => {
  return apiClient.post("/propertyslot", {
    propertyId: propertyId,
    availableDays: range
  });
};

/**
 * Delete property slot
 */
export const deletePropertySlot = (slotId, propertyId) => {
  return apiClient.delete(`/propertyslot/${slotId}/${propertyId}`);
};

// ========================================
// Reservation/Booking APIs
// ========================================

/**
 * Book a property
 */
export const bookingByUserProperty = (propertyId, checkInDate, checkOutDate, numberOfPersonStay) => {
  return apiClient.post("/reservation", {
    propertyId: propertyId,
    tenantId: localStorage.getItem('userId'),
    checkInDate: checkInDate.toString(),
    checkOutDate: checkOutDate.toString(),
    numberOfPersonStay: numberOfPersonStay
  });
};

/**
 * Get user's bookings/reservations
 */
export const getBookingByUserProperty = (userId) => {
  return apiClient.get(`/reservation/${userId}`);
};

// ========================================
// Messaging APIs
// ========================================

/**
 * Get messages for host
 */
export const getMessageByHostId = (hostId) => {
  return apiClient.get(`/message/from-id/${hostId}`);
};

/**
 * Create new message
 */
export const createMessgae = (fromId, toId, propertyId, message) => {
  return apiClient.post("/message/", {
    fromId: fromId,
    toId: toId,
    propertyId: propertyId,
    message: message
  });
};

/**
 * Create host reply message
 */
export const createHostReplyMessgae = (fromId, convertId, message) => {
  return apiClient.post("/message/hostreply", {
    fromId: fromId,
    convertId: convertId,
    message: message
  });
};

/**
 * Get messages by tenant and property
 */
export const getAllMessageByTenantIdAndPropertyId = (propertyId, tenantId) => {
  return apiClient.get(`/message?tenantId=${tenantId}&propertyId=${propertyId}`);
};

/**
 * Get messages by conversation ID
 */
export const getByMessageConversationId = (conversationId) => {
  return apiClient.get(`/message/conversationId?conversationId=${conversationId}`);
};

/**
 * Delete message conversation
 */
export const deleteMessageCoversation = (conversationId) => {
  return apiClient.delete(`/message/conversation/${conversationId}`);
};

// ========================================
// Recommendation APIs
// ========================================

/**
 * Get personalized property recommendations for user
 * Uses ML-based collaborative filtering
 */
export const getRecommentationProperty = (userId) => {
  return apiClient.get(`/recommend/users/${userId}/recommendations`);
};

// ========================================
// User Management APIs
// ========================================

/**
 * Get all users (Admin only)
 */
export const getAllUsers = () => {
  return apiClient.get("/users_with_status");
};

/**
 * Get user by ID
 */
export const getUser = (id) => {
  return apiClient.get(`/user/${id}`);
};

/**
 * Edit user profile
 */
export const editUsers = (formData) => {
  const userId = localStorage.getItem("userId");
  return apiClient.put(`/user/${userId}`, formData);
};

/**
 * Get pending accounts (Admin only)
 */
export const pendingAccount = () => {
  return apiClient.get('/user/sellers');
};

/**
 * Approve/reject user status (Admin only)
 */
export const StatusApprove = (data) => {
  return apiClient.put('/user/status', data);
};

// ========================================
// Geographic Data APIs
// ========================================

/**
 * Get all countries
 */
export const getAllCountries = () => {
  return apiClient.get("/country");
};

/**
 * Get states by country
 */
export const getAllStatesByCountry = (country) => {
  return apiClient.get(`/country/states/${country}`);
};

/**
 * Get cities by country and state
 */
export const getAllCitiesByCountry = (country, state) => {
  return apiClient.get(`/country/cities/${country}/${state}`);
};

// ========================================
// Export API client for advanced usage
// ========================================
export default apiClient;
