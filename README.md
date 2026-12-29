# Secure User Authentication System

A web application backend that lets users register, log in and access protected resources securely.

## Features

- User registration and login
- Password hashing with bcrypt (passwords are never stored in plain text)
- Token-based authentication using JSON Web Tokens (JWT)
- Protected routes for logged-in users
- Role-based access control (user and admin)
- Input validation and sanitization
- Rate limiting on login to slow brute-force attacks
- Secure HTTP headers with Helmet

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB (Mongoose) |
| Authentication | JWT, bcrypt |
| Security | Helmet, express-rate-limit |

## Project Structure

```
Secure-User-Authentication-System-1/
├── src/
│   ├── config/        # Database and environment setup
│   ├── controllers/   # Request handling logic
│   ├── middleware/    # Auth, role and rate-limit checks
│   ├── models/        # User schema
│   ├── routes/        # API routes
│   └── server.js      # Entry point
├── .env.example
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (a current LTS version)
- MongoDB (local or MongoDB Atlas)
- Git

### Installation

```bash
git clone https://github.com/<your-username>/Secure-User-Authentication-System-1.git
cd Secure-User-Authentication-System-1
npm install
cp .env.example .env
```

### Environment Variables

Set these in `.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/auth_system
JWT_SECRET=replace_with_a_long_random_string
JWT_EXPIRES_IN=1h
```

### Run

```bash
npm start
```

The server runs at `http://localhost:5000`.

## API Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Create an account | Public |
| POST | `/api/auth/login` | Log in and receive a token | Public |
| GET | `/api/users/me` | View own profile | Logged-in users |
| GET | `/api/admin/users` | List all users | Admin only |

### Example: Register

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"StrongPass@123"}'
```

### Using the Token

Send it with requests to protected routes:

```
Authorization: Bearer <your_token>
```

## Security Practices

- Keep `.env` out of version control (add it to `.gitignore`).
- Use HTTPS in production.
- Use a strong, random JWT secret and short token expiry.
- Return the same error message for a wrong email or wrong password.
- Keep dependencies updated and run `npm audit` regularly.

## Future Enhancements

- Email verification
- Password reset by email
- Two-factor authentication
- Refresh tokens and logout with token revocation
- OAuth login (Google, GitHub)

## Contributing

1. Fork the repository.
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes and push the branch.
4. Open a pull request.
