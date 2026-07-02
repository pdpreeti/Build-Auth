# Backend Developer Intern Assignment

Standalone Next.js 16 app for the backend assignment. It includes:

- JWT authentication with password hashing
- Role-based access control for `user` and `admin`
- Versioned REST API at `/api/v1`
- Protected CRUD APIs for tasks
- Input validation, sanitized strings, and consistent error responses
- OpenAPI JSON documentation at `/api/v1/docs`
- Basic frontend UI at `/`
- Local file-backed demo datastore in `data/db.json`

## Getting Started

```bash
npm install
npm run dev
```

Open:

- App UI: [http://localhost:3000](http://localhost:3000)
- OpenAPI JSON: [http://localhost:3000/api/v1/docs](http://localhost:3000/api/v1/docs)

## API Endpoints

Base URL: `/api/v1`

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| POST | `/auth/register` | No | Register user and return JWT |
| POST | `/auth/login` | No | Login and return JWT |
| GET | `/auth/me` | Bearer JWT | Return current user |
| GET | `/tasks` | Bearer JWT | List own tasks; admins list all |
| POST | `/tasks` | Bearer JWT | Create task |
| GET | `/tasks/:id` | Bearer JWT | Read task by id |
| PUT | `/tasks/:id` | Bearer JWT | Update task |
| DELETE | `/tasks/:id` | Bearer JWT | Delete task |

## Demo Auth Notes

The first registered admin is allowed so the reviewer can create an admin account quickly. Later admin registrations require the `x-admin-registration-key` header to match `ADMIN_REGISTRATION_KEY`.

Set production secrets before deploying:

```bash
JWT_SECRET="replace-with-a-long-random-secret"
ADMIN_REGISTRATION_KEY="replace-with-an-admin-invite-key"
```

## Example Requests

Register:

```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Admin User\",\"email\":\"admin@example.com\",\"password\":\"password123\",\"role\":\"admin\"}"
```

Create task:

```bash
curl -X POST http://localhost:3000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d "{\"title\":\"Build API docs\",\"description\":\"Add OpenAPI JSON\",\"status\":\"todo\"}"
```

## Database Schema

The demo stores data in `data/db.json`. A production database can use this relational schema:

```sql
CREATE TABLE users (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('user', 'admin')),
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tasks (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(160) NOT NULL,
  description TEXT,
  status VARCHAR(20) NOT NULL CHECK (status IN ('todo', 'in-progress', 'done')),
  owner_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

## Scalability Note

For production, move `data/db.json` to Postgres or MongoDB, keep JWT secrets in a managed secret store, add refresh-token rotation with HTTP-only cookies, apply request rate limiting, ship structured logs, and place the app behind a load balancer/CDN. Redis can cache read-heavy task lists or session revocation metadata, while background queues can handle slow side effects such as emails and audit logging.

## Security Choices

- Passwords are hashed with PBKDF2 and per-user salt.
- JWTs are signed with HMAC SHA-256 and include expiry.
- Protected routes require `Authorization: Bearer <token>`.
- Users can access only their tasks; admins can access all tasks.
- Request payloads are validated and simple string fields are sanitized.
