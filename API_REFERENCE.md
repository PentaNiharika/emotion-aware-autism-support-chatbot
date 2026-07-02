# 📚 Complete API Reference & Credentials

## 🔐 Default Credentials

### Admin Account
```
Email: admin@asd.com
Password: Admin@123
Role: admin
Access: Admin Dashboard
```

### Test Child Account (Create Your Own)
```
Example:
Email: child1@test.com
Password: password123
Role: child
Access: Chat Page
```

### Test Parent Account (Create Your Own)
```
Example:
Email: parent1@test.com
Password: password123
Role: parent
Access: Guardian Dashboard
```

---

## 🌐 Server URLs

### Frontend
```
URL: http://localhost:5174
Port: 5174 (or 5173, 5175 if in use)
```

### Backend API
```
Base URL: http://localhost:5000
Port: 5000
```

---

## 📡 API Endpoints

### Authentication Routes

#### 1. Register New User
```
POST /api/auth/register
Content-Type: application/json

Request Body:
{
  "email": "user@example.com",
  "password": "password123",
  "role": "child" | "parent"
}

Response (Success):
{
  "msg": "Registered successfully",
  "user": {
    "_id": "...",
    "email": "user@example.com",
    "role": "child",
    "createdAt": "2024-12-22T...",
    "updatedAt": "2024-12-22T..."
  }
}

Response (Error):
{
  "msg": "User already exists" | "Registration error"
}

Status Codes:
200 - Success
400 - User already exists
500 - Server error
```

#### 2. Login User
```
POST /api/auth/login
Content-Type: application/json

Request Body:
{
  "email": "user@example.com",
  "password": "password123",
  "role": "child" | "parent" | "admin"
}

Response (Success - Child/Parent):
{
  "token": "eyJhbGc...",
  "role": "child",
  "user": {
    "_id": "...",
    "email": "user@example.com",
    "role": "child"
  }
}

Response (Success - Admin):
{
  "token": "eyJhbGc...",
  "role": "admin"
}

Response (Error):
{
  "msg": "User not found" | "Wrong password" | "Invalid admin credentials"
}

Status Codes:
200 - Success
401 - Authentication failed
500 - Server error
```

#### 3. Get All Users (Admin Only)
```
GET /api/auth/users
Authorization: Bearer <JWT_TOKEN>
Token Required: YES (admin role)

Response (Success):
[
  {
    "_id": "...",
    "email": "child1@test.com",
    "role": "child",
    "createdAt": "2024-12-22T..."
  },
  {
    "_id": "...",
    "email": "parent1@test.com",
    "role": "parent",
    "createdAt": "2024-12-22T..."
  }
]

Response (Error):
{
  "msg": "Access denied" | "Invalid token" | "No token provided"
}

Status Codes:
200 - Success
401 - Not authenticated
403 - Not authorized (not admin)
500 - Server error
```

---

### Chat Routes

#### 1. Send Chat Message
```
POST /api/chat
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
Token Required: YES (child or parent role)

Request Body:
{
  "text": "I'm feeling sad today"
}

Response (Success):
{
  "reply": "I'm sorry that you feel sad. I am here for you."
}

Bot Responses:
- If text includes "sad" → "I'm sorry that you feel sad. I am here for you."
- If text includes "happy" → "That makes me happy too!"
- Otherwise → "I am listening. Tell me more."

Saved to Database:
{
  "_id": "...",
  "userId": "...",
  "role": "child",
  "message": "I'm feeling sad today",
  "response": "I'm sorry that you feel sad. I am here for you.",
  "createdAt": "2024-12-22T..."
}

Status Codes:
200 - Success
401 - Not authenticated
403 - Access denied
500 - Server error
```

#### 2. Get Chat History (Parent Only)
```
GET /api/chat/history
Authorization: Bearer <JWT_TOKEN>
Token Required: YES (parent role only)

Response (Success):
[
  {
    "_id": "...",
    "userId": "...",
    "role": "child",
    "message": "I'm feeling sad today",
    "response": "I'm sorry that you feel sad. I am here for you.",
    "createdAt": "2024-12-22T12:34:56.000Z",
    "updatedAt": "2024-12-22T12:34:56.000Z"
  },
  {
    "_id": "...",
    "userId": "...",
    "role": "child",
    "message": "I'm happy",
    "response": "That makes me happy too!",
    "createdAt": "2024-12-22T12:35:10.000Z",
    "updatedAt": "2024-12-22T12:35:10.000Z"
  }
]

Response (Error):
{
  "msg": "Access denied" | "Invalid token"
}

Status Codes:
200 - Success
401 - Not authenticated
403 - Access denied (not parent)
500 - Server error
```

---

## 🔑 JWT Token Format

### Token Structure
```
Header: { "alg": "HS256", "typ": "JWT" }

Payload - Child/Parent:
{
  "id": "user_id_from_mongodb",
  "role": "child" | "parent",
  "email": "user@example.com",
  "iat": 1703275200,
  "exp": 1703361600
}

Payload - Admin:
{
  "role": "admin",
  "email": "admin@asd.com",
  "iat": 1703275200,
  "exp": 1703361600
}

Signature: HMAC-SHA256(header + payload, JWT_SECRET)
```

### Token Usage
```
Headers:
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 🗄️ MongoDB Collections

### Users Collection
```
Collection: users

Document:
{
  "_id": ObjectId("..."),
  "email": "user@example.com",
  "password": "$2a$10$...", // bcrypt hashed
  "role": "child" | "parent",
  "createdAt": ISODate("2024-12-22T..."),
  "updatedAt": ISODate("2024-12-22T...")
}

Indexes:
- Unique index on "email"
```

### ChatMessages Collection
```
Collection: chatmessages

Document:
{
  "_id": ObjectId("..."),
  "userId": ObjectId("..."), // Reference to User
  "role": "child" | "parent",
  "message": "User's message text",
  "response": "Bot's response text",
  "createdAt": ISODate("2024-12-22T..."),
  "updatedAt": ISODate("2024-12-22T...")
}

Indexes:
- Index on "userId"
- Index on "createdAt"
```

---

## 📋 Error Codes

### Authentication Errors
```
"No token provided" - 401
"Invalid token" - 401
"User not found" - 401
"Wrong password" - 401
"Invalid admin credentials" - 401
```

### Authorization Errors
```
"Access denied" - 403
"Access denied" (wrong role) - 403
```

### Validation Errors
```
"User already exists" - 400
"Registration error" - 500
"Login error" - 500
```

### Database Errors
```
"Failed to load users" - 500
"Error fetching users" - 500
```

---

## 🧪 Testing with cURL

### Test Registration
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "role": "child"
  }'
```

### Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "role": "child"
  }'
```

### Test Chat
```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "text": "I am feeling happy"
  }'
```

### Test Get Users (Admin)
```bash
curl -X GET http://localhost:5000/api/auth/users \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN_HERE"
```

### Test Chat History (Parent)
```bash
curl -X GET http://localhost:5000/api/chat/history \
  -H "Authorization: Bearer YOUR_PARENT_TOKEN_HERE"
```

---

## 🔄 Request/Response Flow Examples

### Example 1: Child Registration & Login & Chat

**Step 1: Register**
```
POST /api/auth/register
→ 200 OK { "msg": "Registered successfully", "user": {...} }
```

**Step 2: Login**
```
POST /api/auth/login
→ 200 OK { "token": "eyJ...", "role": "child", "user": {...} }
→ Frontend stores token in localStorage
```

**Step 3: Send Message**
```
POST /api/chat
Header: Authorization: Bearer eyJ...
Body: { "text": "I'm happy" }
→ 200 OK { "reply": "That makes me happy too!" }
→ Message saved to DB with response
```

### Example 2: Parent Monitoring

**Step 1: Login**
```
POST /api/auth/login
→ 200 OK { "token": "eyJ...", "role": "parent" }
```

**Step 2: Get Chat History**
```
GET /api/chat/history
Header: Authorization: Bearer eyJ...
→ 200 OK [
  {
    "message": "I'm happy",
    "response": "That makes me happy too!",
    "createdAt": "..."
  }
]
```

### Example 3: Admin Dashboard

**Step 1: Admin Login**
```
POST /api/auth/login
Body: { "email": "admin@asd.com", "password": "Admin@123", "role": "admin" }
→ 200 OK { "token": "eyJ...", "role": "admin" }
```

**Step 2: Get All Users**
```
GET /api/auth/users
Header: Authorization: Bearer eyJ...
→ 200 OK [
  { "_id": "...", "email": "child1@...", "role": "child" },
  { "_id": "...", "email": "parent1@...", "role": "parent" }
]
```

---

## 📊 Environment Variables

### Backend .env
```
JWT_SECRET=asd_secret_key
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/asddb
ADMIN_EMAIL=admin@asd.com
ADMIN_PASSWORD=Admin@123
```

### Frontend (Not needed - API calls use hardcoded localhost)
```
VITE_API_URL=http://localhost:5000
```

---

## ✅ Testing Checklist

### Registration Test
- [ ] Register with valid email and password
- [ ] Get success message
- [ ] Try registering with same email - should fail
- [ ] Password should not be displayed
- [ ] Auto-redirect to login

### Login Test
- [ ] Login with correct credentials - success
- [ ] Login with wrong password - fail
- [ ] Login with non-existent email - fail
- [ ] Invalid credentials show error

### Chat Test
- [ ] Send message as child
- [ ] Receive bot response
- [ ] Message appears with animation
- [ ] Message saved to DB
- [ ] Test emotion recognition (sad, happy, other)

### Parent Monitoring Test
- [ ] Parent can see child's chat history
- [ ] Timestamps are correct
- [ ] Messages are properly formatted
- [ ] Can only see their own child's data

### Admin Test
- [ ] Admin can see all users
- [ ] Users grouped by role
- [ ] Stats show correct counts
- [ ] Can only access with correct credentials

---

**Reference Document Complete! 📚**

Save this file for quick API lookups and testing.
