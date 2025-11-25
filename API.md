# CampusConnect API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All API endpoints (except login and register) require a valid JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## API Endpoints

### Authentication

#### Register User
```http
POST /auth/register
```

Request body:
```json
{
  "email": "user@example.com",
  "password": "password123",
  "role": "student",
  "name": "John Doe",
  "phone": "1234567890"
}
```

Response (201 Created):
```json
{
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "student"
  },
  "token": "jwt_token"
}
```

#### Login
```http
POST /auth/login
```

Request body:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

Response (200 OK):
```json
{
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "student"
  },
  "token": "jwt_token"
}
```

### Users

#### Get User Profile
```http
GET /users/profile
```

Response (200 OK):
```json
{
  "id": "user_id",
  "email": "user@example.com",
  "name": "John Doe",
  "role": "student",
  "phone": "1234567890",
  "createdAt": "2024-03-15T10:00:00Z"
}
```

#### Update User Profile
```http
PUT /users/profile
```

Request body:
```json
{
  "name": "John Doe",
  "phone": "1234567890"
}
```

Response (200 OK):
```json
{
  "id": "user_id",
  "email": "user@example.com",
  "name": "John Doe",
  "role": "student",
  "phone": "1234567890",
  "updatedAt": "2024-03-15T11:00:00Z"
}
```

### Courses

#### Get All Courses
```http
GET /courses
```

Query Parameters:
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `search` (optional): Search term
- `sort` (optional): Sort field (e.g., "title", "-createdAt")

Response (200 OK):
```json
{
  "courses": [
    {
      "id": "course_id",
      "title": "Web Development",
      "code": "CS101",
      "description": "Introduction to web development",
      "credits": 3,
      "instructor": {
        "id": "instructor_id",
        "name": "Dr. Smith"
      }
    }
  ],
  "pagination": {
    "total": 100,
    "page": 1,
    "limit": 10,
    "pages": 10
  }
}
```

#### Create Course
```http
POST /courses
```

Request body:
```json
{
  "title": "Web Development",
  "code": "CS101",
  "description": "Introduction to web development",
  "credits": 3
}
```

Response (201 Created):
```json
{
  "id": "course_id",
  "title": "Web Development",
  "code": "CS101",
  "description": "Introduction to web development",
  "credits": 3,
  "instructor": {
    "id": "instructor_id",
    "name": "Dr. Smith"
  },
  "createdAt": "2024-03-15T10:00:00Z"
}
```

#### Enroll in Course
```http
POST /courses/:courseId/enroll
```

Response (200 OK):
```json
{
  "message": "Successfully enrolled in course",
  "enrollment": {
    "id": "enrollment_id",
    "courseId": "course_id",
    "studentId": "student_id",
    "enrolledAt": "2024-03-15T10:00:00Z"
  }
}
```

### Assignments

#### Get Course Assignments
```http
GET /courses/:courseId/assignments
```

Response (200 OK):
```json
{
  "assignments": [
    {
      "id": "assignment_id",
      "title": "Project 1",
      "description": "Build a web application",
      "dueDate": "2024-04-01T23:59:59Z",
      "totalPoints": 100,
      "submissions": [
        {
          "id": "submission_id",
          "studentId": "student_id",
          "submittedAt": "2024-03-15T10:00:00Z",
          "grade": 85
        }
      ]
    }
  ]
}
```

#### Submit Assignment
```http
POST /assignments/:assignmentId/submit
```

Request body (multipart/form-data):
```
file: <file>
comments: "Assignment submission"
```

Response (201 Created):
```json
{
  "id": "submission_id",
  "assignmentId": "assignment_id",
  "studentId": "student_id",
  "submittedAt": "2024-03-15T10:00:00Z",
  "fileUrl": "https://storage.example.com/submissions/file.pdf"
}
```

### Events

#### Get All Events
```http
GET /events
```

Query Parameters:
- `startDate` (optional): Filter events after this date
- `endDate` (optional): Filter events before this date
- `type` (optional): Filter by event type

Response (200 OK):
```json
{
  "events": [
    {
      "id": "event_id",
      "title": "Tech Workshop",
      "description": "Web development workshop",
      "date": "2024-03-20T10:00:00Z",
      "location": "Room 101",
      "type": "workshop",
      "organizer": {
        "id": "organizer_id",
        "name": "Tech Club"
      }
    }
  ]
}
```

#### Create Event
```http
POST /events
```

Request body:
```json
{
  "title": "Tech Workshop",
  "description": "Web development workshop",
  "date": "2024-03-20T10:00:00Z",
  "location": "Room 101",
  "type": "workshop"
}
```

Response (201 Created):
```json
{
  "id": "event_id",
  "title": "Tech Workshop",
  "description": "Web development workshop",
  "date": "2024-03-20T10:00:00Z",
  "location": "Room 101",
  "type": "workshop",
  "organizer": {
    "id": "organizer_id",
    "name": "Tech Club"
  },
  "createdAt": "2024-03-15T10:00:00Z"
}
```

## Error Handling

All error responses follow this format:
```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description",
    "details": {}
  }
}
```

### Common Error Codes

| Code | Description |
|------|-------------|
| `VALIDATION_ERROR` | Request validation failed |
| `AUTHENTICATION_ERROR` | Invalid or missing authentication |
| `AUTHORIZATION_ERROR` | Insufficient permissions |
| `NOT_FOUND` | Resource not found |
| `DUPLICATE_ENTRY` | Resource already exists |
| `INTERNAL_ERROR` | Server error |

### Example Error Response
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request data",
    "details": {
      "email": "Invalid email format",
      "password": "Password must be at least 8 characters"
    }
  }
}
```

## Rate Limiting

API requests are limited to:
- 100 requests per minute for authenticated users
- 20 requests per minute for unauthenticated users

Rate limit headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1615800000
```

## WebSocket Events

Connect to WebSocket server:
```
ws://localhost:5000
```

### Events

#### User Events
- `user:online` - User comes online
- `user:offline` - User goes offline
- `user:typing` - User is typing

#### Message Events
- `message:new` - New message received
- `message:read` - Message marked as read
- `message:deleted` - Message deleted

#### Notification Events
- `notification:new` - New notification
- `notification:read` - Notification marked as read

Example WebSocket message:
```json
{
  "type": "message:new",
  "data": {
    "id": "message_id",
    "sender": {
      "id": "user_id",
      "name": "John Doe"
    },
    "content": "Hello!",
    "timestamp": "2024-03-15T10:00:00Z"
  }
}
``` 