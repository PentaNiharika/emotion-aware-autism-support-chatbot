# 🚀 Quick Start Guide

## Step 1: Ensure MongoDB is Running
Make sure MongoDB is running on your system. If not installed, install it first.

## Step 2: Start Backend (Terminal 1)
```bash
cd c:\Users\godis\OneDrive\Desktop\ASD_MERN_Project\backend
npm run dev
```
✅ You should see: `Backend running on 5000` and `MongoDB connected locally`

## Step 3: Start Frontend (Terminal 2)
```bash
cd c:\Users\godis\OneDrive\Desktop\ASD_MERN_Project\frontend
npm run dev
```
✅ You should see: `VITE v5.4.21 ready in XXX ms`

## Step 4: Open Browser
Navigate to: **http://localhost:5174**

---

## 🎯 Test the Application

### 1️⃣ Test Child Registration & Chat
1. Click "👧 Child Login"
2. Click "First time here? Register Now →"
3. Fill in email: `child1@test.com`
4. Fill in password: `password123`
5. Click "Register"
6. Log in with the credentials
7. Type messages like:
   - "sad" → Gets compassionate response
   - "happy" → Gets celebratory response
   - "how are you" → Gets listening response

### 2️⃣ Test Parent Monitoring
1. Click "👨‍👩‍👧 Parent Login"
2. Click "New here? Register Now →"
3. Fill in email: `parent1@test.com`
4. Fill in password: `password123`
5. Click "Register" and login
6. You'll see the child's chat history
7. View all conversations with timestamps

### 3️⃣ Test Admin Dashboard
1. Click "👨‍💼 Admin Login"
2. Email: `admin@asd.com` (from .env)
3. Password: `Admin@123` (from .env)
4. View all registered children and parents
5. See statistics and user counts

---

## 🎨 Features You'll Notice

✨ **Beautiful Animations**
- Gentle floating animations on home page
- Smooth slide-in effects for cards
- Pulse effects on headings
- Scale animations on buttons

🎯 **Therapy-Friendly Design**
- Calming color gradients
- Large, readable text
- Clear visual hierarchy
- Soothing animations (no jarring effects)

💾 **Data Persistence**
- All users stored in MongoDB
- Chat history tracked with timestamps
- Real-time user management in admin panel

🔒 **Security**
- Password hashing with bcryptjs
- JWT token-based authentication
- Role-based access control
- Admin-only routes protected

---

## 📱 Responsive Design

The application works on:
- ✅ Desktop browsers
- ✅ Tablets
- ✅ Mobile devices (with appropriate scaling)

---

## 🆘 If Something Goes Wrong

**Port 5174 Already in Use?**
- Vite will automatically use 5175, 5176, etc.
- Check the terminal output for the correct port

**MongoDB Connection Failed?**
- Ensure MongoDB is running
- Check if localhost:27017 is accessible
- Verify MONGO_URI in .env

**Users Not Saving?**
- Check MongoDB is connected
- Look at backend terminal for errors
- Clear browser cache and try again

---

## 📊 Test Data Flow

```
Child Registers → Stored in MongoDB → 
Child Logs In → Gets JWT Token → 
Child Chats → Message + Response Saved → 
Parent Views → Sees Chat History → 
Admin Checks → Sees All Users
```

---

## ✅ Success Indicators

You'll know everything is working when:

1. ✅ Home page loads with beautiful gradient background
2. ✅ Login pages have smooth animations
3. ✅ Cards are large and clear (not tiny)
4. ✅ Registration works and redirects to login
5. ✅ Chat page has therapy-friendly animations
6. ✅ Messages appear with smooth animations
7. ✅ Admin dashboard shows registered users
8. ✅ Parent dashboard shows child conversations

---

**Enjoy the Autism Support Chat System! 🎉**

For any issues, check the main README.md file.
