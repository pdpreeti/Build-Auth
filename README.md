This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

The backend assignment has been moved into the separate `backend-assignment-app` folder.

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

# 🔐 MERN Authentication & CRUD System

A full-stack web application built with the **MERN Stack** that demonstrates secure authentication, role-based authorization, and CRUD operations. The project follows modern backend development practices with a scalable architecture, RESTful APIs, JWT authentication, and a React frontend for interacting with protected resources.

---

## 🚀 Features

### Authentication
- User Registration
- User Login
- Password Hashing using bcrypt
- JWT-based Authentication
- Protected Routes

### Authorization
- Role-Based Access Control (Admin & User)
- Secure Middleware for Authorization

### CRUD Operations
- Create Records
- Read Records
- Update Records
- Delete Records

### Backend
- RESTful API Architecture
- Input Validation
- Centralized Error Handling
- API Versioning
- MongoDB Database Integration
- Modular Folder Structure

### Frontend
- React.js User Interface
- User Registration & Login
- Protected Dashboard
- CRUD Management
- API Integration using Axios
- Success & Error Notifications

---

## 🛠 Tech Stack

### Frontend
- React.js
- Axios
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- Express Validator
- dotenv
- CORS

---

## ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/your-username/your-repository.git
```

Navigate to the project folder.

```bash
cd your-repository
```

---

## Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file and add the following variables:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

Run the backend server:

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 🔑 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/v1/auth/register | Register User |
| POST | /api/v1/auth/login | Login User |

### CRUD

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/v1/items | Get All Items |
| GET | /api/v1/items/:id | Get Single Item |
| POST | /api/v1/items | Create Item |
| PUT | /api/v1/items/:id | Update Item |
| DELETE | /api/v1/items/:id | Delete Item |

---

## 🔒 Security Features

- JWT Authentication
- Password Hashing using bcrypt
- Protected Routes
- Role-Based Authorization
- Input Validation
- Error Handling
- Environment Variables
- Secure API Structure

---

## 📚 API Documentation

The APIs can be tested using:

- Postman Collection
- Swagger Documentation *(if implemented)*

---

## 📸 Screenshots

Add screenshots of:

- Login Page
- Register Page
- Dashboard
- CRUD Operations

---

## 🎯 Learning Outcomes

This project helped strengthen my understanding of:

- REST API Development
- Authentication & Authorization
- JWT Implementation
- MongoDB & Mongoose
- Express Middleware
- React API Integration
- Error Handling
- Scalable Backend Architecture
- Secure Web Development Practices

---

## 🔮 Future Improvements

- Refresh Token Authentication
- Email Verification
- Password Reset
- Docker Support
- Redis Caching
- File Uploads
- Unit Testing
- CI/CD Pipeline

---

## 👩‍💻 Author

**Preeti Desai**

Aspiring Full Stack Developer passionate about building secure, scalable, and user-friendly web applications using the MERN Stack.

---

## 📄 License

This project is created for learning and portfolio purposes.
