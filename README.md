# Backend Intern Task

A complete production-ready backend API with basic frontend for a Backend Developer Intern assignment.

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **Swagger** - API documentation

### Frontend
- **React.js** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS** - Styling

## Features

### Backend Features
- User registration and login with JWT authentication
- Password hashing with bcrypt
- Role-based access control (user/admin)
- CRUD operations for Tasks
- Tasks belong to logged-in users
- Only admin users can delete tasks
- API versioning (/api/v1)
- Input validation and sanitization
- Proper error handling and HTTP status codes
- Swagger API documentation

### Frontend Features
- User registration and login
- JWT token management
- Dashboard with task CRUD operations
- Responsive design
- Error handling and success messages

## Project Structure

```
backend-intern-task/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── validation.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── tasks.js
│   ├── app.js
│   ├── server.js
│   ├── swagger.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Dashboard.js
│   │   ├── api.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── README.md
└── TODO.md
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend-intern-task/backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory with the following content:
   ```
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/backend-intern-task
   JWT_SECRET=your-super-secret-jwt-key-here-change-in-production
   JWT_EXPIRE=30d
   ```

4. Start MongoDB service (if using local MongoDB):
   ```bash
   # On Windows
   net start MongoDB

   # On macOS
   brew services start mongodb/brew/mongodb-community

   # On Linux
   sudo systemctl start mongod
   ```

5. Start the backend server:
   ```bash
   npm run dev
   ```

The backend server will start on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd backend-intern-task/frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm start
   ```

The frontend will be available at `http://localhost:3000`

## API Documentation

Once the backend is running, you can access the Swagger API documentation at:
`http://localhost:5000/api-docs`

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current user info (requires authentication)

### Tasks
- `GET /api/v1/tasks` - Get all tasks for logged-in user (requires authentication)
- `GET /api/v1/tasks/:id` - Get single task (requires authentication)
- `POST /api/v1/tasks` - Create new task (requires authentication)
- `PUT /api/v1/tasks/:id` - Update task (requires authentication)
- `DELETE /api/v1/tasks/:id` - Delete task (admin only, requires authentication)

## Sample API Requests

### Register User
```bash
POST http://localhost:5000/api/v1/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Login
```bash
POST http://localhost:5000/api/v1/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create Task (include JWT token in Authorization header)
```bash
POST http://localhost:5000/api/v1/tasks
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the backend intern task project",
  "status": "in-progress",
  "priority": "high"
}
```

### Get Tasks
```bash
GET http://localhost:5000/api/v1/tasks
Authorization: Bearer YOUR_JWT_TOKEN
```

## Scalability Considerations

### Caching
- Implement Redis for session storage and API response caching
- Cache frequently accessed data to reduce database load

### Load Balancing
- Use Nginx as a reverse proxy and load balancer
- Distribute traffic across multiple server instances

### Microservices Architecture
- Split the application into microservices (auth, tasks, notifications)
- Use API Gateway for routing and authentication
- Implement service discovery and communication

### Database Optimization
- Use database indexing for better query performance
- Implement database sharding for horizontal scaling
- Use connection pooling for efficient database connections

### Monitoring and Logging
- Implement centralized logging with tools like Winston
- Use monitoring tools like PM2 for process management
- Set up application performance monitoring (APM)

## Security Best Practices

- JWT tokens are securely stored and validated
- Passwords are hashed using bcrypt
- Input validation and sanitization implemented
- CORS configured for cross-origin requests
- Rate limiting can be added for API protection
- HTTPS should be used in production

## Testing

### Backend Testing
```bash
cd backend-intern-task/backend
npm test
```

### Frontend Testing
```bash
cd backend-intern-task/frontend
npm test
```

## Deployment

### Backend Deployment
1. Set up a production MongoDB instance (MongoDB Atlas recommended)
2. Configure environment variables for production
3. Use PM2 for process management
4. Set up reverse proxy with Nginx
5. Configure SSL certificates

### Frontend Deployment
1. Build the production bundle:
   ```bash
   npm run build
   ```
2. Serve static files using Nginx or Apache
3. Configure proper CORS settings

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
