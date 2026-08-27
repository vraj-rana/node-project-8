# Modern Category Admin Panel

A secure, high-fidelity **Admin Panel Dashboard** built with **Node.js**, **Express.js**, **MongoDB**, **EJS**, **Tailwind CSS**, and **Passport.js**. 

This application maintains the exact logic, flows, schemas, and routes of the reference project, but is redesigned from scratch using a modern, clean Tailwind CSS layout.

# Code Walkthrough

https://drive.google.com/file/d/1Ruu9EFadakZ98hETe4KnOsizI9yDRTON/view?usp=sharing
---

## 🎨 Redesigned Tailwind CSS UI Features
- **Sleek Layout**: Clean slate-900 sidebar navigation panel with high-contrast text and modern icons.
- **Card-based grids**: Elegant metric cards for stats on the home screen.
- **Visual Forms**: Modern input boxes with floating borders and absolute password eye toggles.
- **Dynamic Previews**: Instant profile avatar and product image preview using client-side FileReader APIs.
- **Verification Countdown**: Custom visual countdown timers on the OTP verification screen and login attempt lockout banner.

---

## ✨ System Features

- 🔐 **Secure Authentication**: Built with Passport.js local email/password strategy.
- 🔑 **Bcrypt Hashing**: Multi-round password salting and hashing.
- 🛡️ **Guarded Routes**: Middleware preventing unauthenticated access to dashboards, categories, products, or profile routes.
- 📂 **Category CRUD**: Full Create, Read, Update, Delete category entities.
- 📦 **Products Inventory CRUD**: Product creation referencing categories with multipart files (image uploads via Multer).
- 🧹 **Garbage Collection**: Automatic deletion of corresponding product image files from the disk when products are deleted or their images are updated.
- 🚫 **Lockout Security**: Lockout window (5 mins) after 3 sequential password change failures.
- 📧 **Forgot Password Workflow**: Standard OTP verification code generation (5 mins expiry) sent via Gmail transporter.
- ✉️ **Flash Notifications**: Interactive green/red alert boxes displaying state notifications.

---

## 🛠️ Tech Stack

- **Frontend**: EJS, Tailwind CSS CDN, FontAwesome, JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose Object Modeling)
- **File Storage**: Multer (disk storage engine saving files locally under `uploads/`)
- **Authentication**: Passport.js, Express Session, Cookies, Bcrypt
- **Mailer**: Nodemailer, OTP Generator

---

## ⚙️ Setup and Installation

### Prerequisites
- [Node.js](https://nodejs.org) (v16+ recommended)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) running locally on port 27017

### Installation Steps

1. **Clone or copy this directory to your system**.
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Configure Environment Variables**:
   Create a `.env` file in the root directory (or use the pre-generated one):
   ```env
   PORT=3000
   SESSION_SECRET=your-secure-session-key
   MONGODB_URI=mongodb://localhost:27017/adminPanel-Category
   
   # For sending forgot password OTP emails (e.g. Gmail)
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-specific-password
   ```

4. **Launch Server**:
   For development mode with automatic restarts (via nodemon):
   ```bash
   npm start
   ```
   Or launch directly with Node:
   ```bash
   node index.js
   ```

5. **Access Application**:
   Open browser and navigate to `http://localhost:3000`.
