# JWT Authentication Setup Instructions

## What Was Implemented

### Backend (C# .NET)

1. ✅ Added JWT authentication packages
2. ✅ Created User model with authentication fields
3. ✅ Created AuthController with login/register endpoints
4. ✅ Protected BookController with [Authorize] attribute
5. ✅ Configured JWT in Program.cs and appsettings.json

### Frontend (React/TypeScript)

1. ✅ Created authentication context and provider
2. ✅ Created login/register page
3. ✅ Added JWT token to all API requests
4. ✅ Protected routes - login required to access dashboard
5. ✅ Added logout functionality in header

## Setup Instructions

### Backend Setup

1. **Stop the running backend** (if running)

2. **Restore packages:**

   ```bash
   cd backend
   dotnet restore
   ```

3. **Create database migration:**

   ```bash
   dotnet ef migrations add AddUserAuthentication
   dotnet ef database update
   ```

4. **Run the backend:**
   ```bash
   dotnet run
   ```

The backend will start on http://localhost:5000

### Frontend Setup

1. **Install dependencies** (if not already done):

   ```bash
   cd frontend
   npm install
   ```

2. **Run the frontend:**
   ```bash
   npm run dev
   ```

The frontend will start on http://localhost:5173

## Usage

1. **Open** http://localhost:5173 in your browser
2. **Register** a new account using the sign-up form
3. **Login** with your credentials
4. The JWT token will be automatically stored in localStorage
5. All API requests will include the token in the Authorization header
6. Click **Logout** button in the header to sign out

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Books (Protected - Requires JWT Token)

- `GET /api/books` - Get all books
- `POST /api/books` - Create book
- `PUT /api/books/{id}` - Update book
- `DELETE /api/books/{id}` - Delete book

## Security Features

✅ Passwords are hashed using SHA256
✅ JWT tokens expire after 7 days
✅ All book operations require authentication
✅ Token stored in localStorage
✅ Token automatically included in API requests
✅ Unique username and email validation

## Testing

1. Register a new account
2. Try to access the dashboard (should work after login)
3. Logout and try to access books (should redirect to login)
4. Login again (your session is restored)
