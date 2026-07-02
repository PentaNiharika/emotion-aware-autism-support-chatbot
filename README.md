# 🧩 Autism Support Chat System

A comprehensive MERN (MongoDB, Express, React, Node.js) application designed to provide supportive communication for children with autism, with parental monitoring capabilities and admin management features.

---

## ✨ Features

### 👧 Child Interface
- **Therapy-Friendly Chat**: Gentle animations and calming color schemes designed for autism support
- **Emotional Expression**: Simple interface for children to express their feelings
- **Smart Responses**: AI-powered chatbot that recognizes emotions and provides supportive responses
- **Session-Based**: Secure login system for individual children

### 👨‍👩‍👧 Parent/Guardian Dashboard
- **Chat Monitoring**: View all conversations between your child and the chatbot
- **Progress Tracking**: Monitor emotional expressions and interaction patterns
- **Timestamps**: See when each conversation occurred
- **Secure Access**: Password-protected parent accounts

### 👨‍💼 Admin Dashboard
- **User Management**: View all registered children and parents
- **Statistics**: Real-time metrics on system usage
- **System Monitoring**: Separate admin login for system oversight
- **Registration Tracking**: See when users registered

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB running locally on port 27017
- npm or yarn package manager

### Installation

#### 1. Clone/Navigate to Project
```bash
cd ASD_MERN_Project
```

#### 2. Backend Setup
```bash
cd backend
npm install
```

#### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

### Configuration

#### Backend .env File
Create a `.env` file in the backend folder with:
```
JWT_SECRET=asd_secret_key
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/asddb
ADMIN_EMAIL=admin@asd.com
ADMIN_PASSWORD=Admin@123
```

#### MongoDB Setup
Ensure MongoDB is running:
```bash
# MongoDB should be accessible at mongodb://127.0.0.1:27017
```

---

## 🎯 Running the Application

### Terminal 1 - Start Backend Server
```bash
cd backend
npm run dev
```
Backend will run on `http://localhost:5000`

### Terminal 2 - Start Frontend Development Server
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:5174`

---

## 📱 How to Use

### For Children
1. **Home Page**: Click "👧 Child Login"
2. **First Time Users**: Click "First time here? Register Now →"
3. **Register**: Create account with email and password
4. **Login**: Log in with your credentials
5. **Chat**: Express your feelings to the supportive chatbot
6. **Emotions Recognized**: 
   - Type "sad" → Get compassionate response
   - Type "happy" → Get celebratory response
   - Type anything else → Get a listening response

### For Parents
1. **Home Page**: Click "👨‍👩‍👧 Parent Login"
2. **First Time Users**: Click "New here? Register Now →"
3. **Register**: Create parent account
4. **Login**: Access the Guardian Dashboard
5. **Monitor**: View all your child's conversations
6. **Track Progress**: See emotional patterns over time

### For Admins
1. **Home Page**: Click "👨‍💼 Admin Login"
2. **Credentials**: Use email and password from .env file
3. **Dashboard**: View all registered users
4. **Statistics**: See breakdown of children and parents
5. **System Health**: Monitor overall system usage

---

## 🎨 Design Features

### Therapy-Friendly Animations
- **Gentle Floating**: Soft, non-intrusive animations
- **Smooth Transitions**: All interactions have smooth, calming animations
- **Gradient Backgrounds**: Beautiful, soothing color gradients
- **Emoji Support**: Visual cues with emojis for better understanding

### Color Scheme
- **Child Pages**: Blue/Purple gradients (calming and engaging)
- **Parent Pages**: Green/Emerald gradients (trustworthy and supportive)
- **Admin Pages**: Gray/Slate gradients (professional and secure)
- **Interactive Elements**: Smooth hover effects with scale transitions

### Accessibility
- Clear, large fonts
- High contrast text
- Simple navigation
- Minimal distractions
- Keyboard support

---

## 📊 Database Schema

### User Model
```javascript
{
  _id: ObjectId,
  email: String (unique),
  password: String (bcrypt hashed),
  role: "child" | "parent",
  createdAt: Date,
  updatedAt: Date
}
```

### ChatMessage Model
```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference to User),
  role: "child" | "parent",
  message: String,
  response: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔒 Security Features

- **Password Encryption**: All passwords hashed with bcryptjs
- **JWT Authentication**: Secure token-based authentication
- **Role-Based Access**: Different dashboards for different user types
- **Admin Protection**: Admin login requires special credentials
- **Password Validation**: Responses hide sensitive data

---

## 📝 API Endpoints

### Authentication Routes `/api/auth`
- `POST /register` - Register new user (child/parent)
- `POST /login` - Login user
- `GET /users` - Get all users (admin only)

### Chat Routes `/api/chat`
- `POST /` - Send message to chatbot (child/parent)
- `GET /history` - Get chat history (parent only)

---

## 🛠️ Tech Stack

### Frontend
- **React 18**: UI framework
- **Framer Motion**: Advanced animations
- **Tailwind CSS**: Utility-first styling
- **Axios**: HTTP client
- **React Router**: Navigation
- **Vite**: Build tool

### Backend
- **Node.js**: Runtime
- **Express**: Web framework
- **MongoDB**: Database
- **Mongoose**: ODM for MongoDB
- **JWT**: Authentication
- **bcryptjs**: Password hashing
- **CORS**: Cross-origin resource sharing

---

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod`
- Check connection string in .env
- Verify port 27017 is not blocked

### Port Already in Use
- Backend: Change PORT in .env
- Frontend: Vite will automatically use next available port

### Authentication Errors
- Clear browser localStorage
- Check JWT_SECRET in .env matches
- Ensure admin credentials are correct

### API Not Responding
- Verify backend is running on correct port
- Check CORS is enabled
- Review browser console for detailed errors

---

## 📈 Future Enhancements

- [ ] Advanced emotion detection with AI/ML
- [ ] Video call support for parent-child sessions
- [ ] Progress reports and analytics
- [ ] Customizable therapy modules
- [ ] Mobile app version
- [ ] Multi-language support
- [ ] Voice interaction support
- [ ] Integration with therapy professionals

---

## 👥 Support & Contribution

For issues, feature requests, or contributions, please reach out to the development team.

---

## 📄 License

This project is designed specifically for autism support and therapy. All rights reserved.

---

**Last Updated**: December 2024

**Version**: 1.0.0

⭐ **Thank you for using Autism Support Chat System!** ⭐
