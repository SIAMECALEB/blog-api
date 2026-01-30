# Blog API

A RESTful API for managing a blog with posts, comments, and user authentication using JWT tokens.

## Tech Stack

- **Node.js** with Express.js
- **PostgreSQL** for database
- **Prisma ORM** v6 for database management
- **JWT** for authentication
- **bcrypt** for password hashing

## Project Structure

```
blog-api/
├── src/
│   ├── app.js                    # Express app configuration
│   ├── server.js                 # Server entry point
│   ├── controllers/              # Route controllers
│   │   ├── authController.js     # Authentication logic
│   │   ├── postController.js     # Post management
│   │   ├── commentController.js  # Comment management
│   │   └── userController.js     # User management
│   ├── routes/                   # API routes
│   │   ├── authRoutes.js
│   │   ├── postRoutes.js
│   │   ├── commentRoutes.js
│   │   └── userRoutes.js
│   ├── middleware/               # Express middleware
│   │   └── authMiddleware.js     # JWT verification
│   └── utils/                    # Utility functions
│       ├── auth.js               # Password & JWT utilities
│       └── prisma.js             # Prisma client instance
├── prisma/
│   ├── schema.prisma             # Database schema
│   └── migrations/               # Database migrations
├── .env                          # Environment variables
└── package.json
```

## Installation

1. **Clone the repository and install dependencies:**
```bash
cd blog-api
npm install
```

2. **Set up PostgreSQL:**
- Make sure PostgreSQL is running on localhost:5432
- Create a database: `createdb blog_api`

3. **Configure environment variables:**
```bash
# Copy .env file and update with your database credentials
DATABASE_URL="postgresql://user:password@localhost:5432/blog_api?schema=public"
JWT_SECRET="your_secret_key_here"
PORT=5000
```

4. **Run Prisma migrations:**
```bash
npm run prisma:migrate
```

5. **Generate Prisma client:**
```bash
npm run prisma:generate
```

## Running the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The API will be available at `http://localhost:5000`

## API Endpoints

### Health Check
- **GET** `/api/health` - Check if API is running

### Authentication
- **POST** `/api/auth/register` - Register new user
  ```json
  {
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```

- **POST** `/api/auth/login` - Login user
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
  Returns JWT token in response

### Posts (Public)
- **GET** `/api/posts` - Get all published posts
- **GET** `/api/posts/:id` - Get specific post by ID

### Posts (Authenticated)
- **POST** `/api/posts` - Create new post (requires auth)
  ```json
  {
    "title": "Post Title",
    "content": "Post content here..."
  }
  ```

- **PUT** `/api/posts/:id` - Update post (author/admin only)
  ```json
  {
    "title": "Updated Title",
    "content": "Updated content...",
    "published": true
  }
  ```

- **DELETE** `/api/posts/:id` - Delete post (author/admin only)

### Comments
- **GET** `/api/posts/:postId/comments` - Get comments for a post

- **POST** `/api/posts/:postId/comments` - Create comment
  ```json
  {
    "content": "Great post!",
    "author": "Jane",
    "email": "jane@example.com"
  }
  ```

- **DELETE** `/api/comments/:id` - Delete comment (admin only, requires auth)

### Users
- **GET** `/api/users` - Get all users (admin only)
- **GET** `/api/users/me` - Get current user profile (requires auth)
- **GET** `/api/users/:id` - Get user profile and published posts

- **PUT** `/api/users/:id` - Update user profile (user or admin)
  ```json
  {
    "username": "new_username",
    "email": "newemail@example.com"
  }
  ```

- **DELETE** `/api/users/:id` - Delete user (admin only)

## Authentication

Include JWT token in the Authorization header:
```bash
curl -H "Authorization: Bearer <your_jwt_token>" http://localhost:5000/api/posts
```

## Database Schema

### User
- `id` - Primary key
- `username` - Unique username
- `email` - Unique email address
- `password` - Hashed password
- `role` - User role (USER, ADMIN)
- `createdAt` - Creation timestamp
- `updatedAt` - Last update timestamp

### Post
- `id` - Primary key
- `title` - Post title
- `content` - Post content
- `published` - Publication status
- `authorId` - Foreign key to User
- `createdAt` - Creation timestamp
- `updatedAt` - Last update timestamp

### Comment
- `id` - Primary key
- `content` - Comment content
- `author` - Comment author name
- `email` - Comment author email (optional)
- `postId` - Foreign key to Post
- `createdAt` - Creation timestamp
- `updatedAt` - Last update timestamp

## Common npm Commands

```bash
# Start the server
npm start

# Development mode with auto-reload
npm run dev

# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Open Prisma Studio (database GUI)
npm run prisma:studio
```

## Testing with curl

### Register a user:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Login:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Create a post (with token):
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "My Blog Post",
    "content": "This is the content of my blog post."
  }'
```

## Environment Variables

```
DATABASE_URL          - PostgreSQL connection string
JWT_SECRET           - Secret key for JWT signing
PORT                 - Server port (default: 5000)
NODE_ENV             - Environment (development/production)
```

## Error Handling

All errors return appropriate HTTP status codes:
- `400` - Bad request (missing/invalid data)
- `401` - Unauthorized (missing/invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not found
- `409` - Conflict (duplicate user)
- `500` - Server error

## Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT-based authentication
- ✅ Role-based access control (USER, ADMIN)
- ✅ Protected routes (author/admin only)
- ✅ CORS enabled
- ✅ Input validation

## Future Enhancements

- [ ] Email verification
- [ ] Password reset
- [ ] Pagination for posts/comments
- [ ] Post categories and tags
- [ ] Comment nested replies
- [ ] Search functionality
- [ ] Rate limiting
- [ ] Refresh tokens
- [ ] API documentation (Swagger/OpenAPI)

## License

MIT
