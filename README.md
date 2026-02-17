# Task Manager Application

A full-stack task management application built with **Next.js** (frontend) and **Node.js/Express** (backend). This application allows users to create, manage, and track their tasks with features like authentication, role-based access control, and an admin panel.

## 🚀 Features

- **User Authentication**: JWT-based authentication with secure login/signup
- **Task Management**: Create, read, update, and delete tasks
- **Role-Based Access**: 
  - Regular users can manage their own tasks
  - Admins can view all tasks from all users
- **Task Properties**: Title, description, status (pending/in-progress/completed), priority (low/medium/high), and due date
- **Responsive Design**: Clean, modern UI that works on all devices
- **API Documentation**: Interactive Swagger documentation for all endpoints

## 🛠️ Tech Stack

### Frontend
- **Next.js 16** - React framework
- **React 19** - UI library
- **Tailwind CSS 4** - Styling

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Swagger** - API documentation
- **bcrypt** - Password hashing

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher)
- **MongoDB** (running locally or MongoDB Atlas account)
- **npm** or **yarn**

## ⚙️ Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd task_manager
```

### 2. Backend Setup

Navigate to the server directory:
```bash
cd server
```

Install dependencies:
```bash
npm install
```

Create a `.env` file in the `server` directory with the following variables:
```env
MONGO_URI=mongodb://localhost:27017/task_manager
TOKEN_SECRET_KEY=your_super_secret_jwt_key_should_be_long_and_random
PORT=5000
```

**Environment Variables Explained:**
- `MONGO_URI`: MongoDB connection string (use your MongoDB Atlas URI if using cloud)
- `TOKEN_SECRET_KEY`: Secret key for JWT token generation (use a strong, random string)
- `PORT`: Port number for the backend server (default: 5000)

Start the backend server:
```bash
npm start
```

The backend server will run at: **http://localhost:5000**

### 3. Frontend Setup

Navigate to the client directory:
```bash
cd ../client
```

Install dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```

The frontend application will run at: **http://localhost:3000**

## 🔑 Admin Credentials

To access the admin panel, use the following credentials:

- **Email**: `test@gmail.com`
- **Password**: `Test@123`

> **Note**: The admin user should be created manually in the database with `role: "admin"` or you can create a regular user and update the role in MongoDB.

## 📚 API Documentation

Once the backend server is running, you can access the interactive Swagger API documentation at:

**http://localhost:5000/api-docs**

The Swagger UI provides:
- Complete API endpoint documentation
- Request/response schemas
- Interactive testing interface
- Authentication examples

## 🌐 Application URLs

| Service | URL | Description |
|---------|-----|-------------|
| **Frontend** | http://localhost:3000 | Main application UI |
| **Backend API** | http://localhost:5000 | REST API server |
| **Swagger Docs** | http://localhost:5000/api-docs | API documentation |
| **Login Page** | http://localhost:3000/login | User login |
| **Signup Page** | http://localhost:3000/signup | User registration |
| **Dashboard** | http://localhost:3000 | User task dashboard |
| **Admin Panel** | http://localhost:3000/admin | Admin panel (admin only) |

## 📖 Usage Guide

### For Regular Users:

1. **Sign Up**: Create a new account at `/signup`
2. **Login**: Sign in at `/login`
3. **Dashboard**: View and manage your tasks at `/`
4. **Create Task**: Click "Add Task" button to create a new task
5. **Edit Task**: Click the edit icon on any task card
6. **Delete Task**: Click the delete icon on any task card

### For Admin Users:

1. **Login**: Sign in with admin credentials
2. **Dashboard**: View your own tasks at `/`
3. **Admin Panel**: Access `/admin` to view all tasks from all users (menu appears automatically for admin users)

## 🔐 Password Requirements

Passwords must meet the following criteria:
- Minimum 8 characters long
- At least 1 lowercase letter
- At least 1 uppercase letter
- At least 1 number
- At least 1 special character/symbol

## 📁 Project Structure

```
task_manager/
├── client/                 # Frontend (Next.js)
│   ├── app/
│   │   ├── _components/   # Shared components
│   │   ├── login/         # Login page
│   │   ├── signup/        # Signup page
│   │   ├── admin/         # Admin panel
│   │   └── page.js        # Dashboard (home)
│   └── package.json
│
└── server/                # Backend (Node.js/Express)
    ├── config/           # Configuration files
    ├── controller/       # Route controllers
    ├── middleware/       # Custom middleware
    ├── model/           # Mongoose models
    ├── router/          # API routes
    ├── utils/           # Utility functions
    ├── index.js         # Server entry point
    └── package.json
```

## 🔌 API Endpoints

### Authentication
- `POST /api/v1/signup` - Register new user
- `POST /api/v1/login` - User login

### Tasks (Protected)
- `GET /api/v1/` - Get user's tasks
- `POST /api/v1/` - Create new task
- `GET /api/v1/:id` - Get task by ID
- `PUT /api/v1/:id` - Update task
- `DELETE /api/v1/:id` - Delete task

### Admin (Protected, Admin Only)
- `GET /api/v1/admin/all` - Get all tasks from all users

> All protected routes require `Authorization: Bearer <token>` header

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally or check your MongoDB Atlas connection string
- Verify the `MONGO_URI` in `.env` is correct

### Port Already in Use
- Change the `PORT` in server `.env` file
- Update the API URL in frontend components accordingly

### CORS Issues
- The backend has CORS enabled by default
- If issues persist, check the CORS configuration in `server/index.js`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as a full-stack task management application demonstrating modern web development practices.

---

**Happy Task Managing! 🎉**
