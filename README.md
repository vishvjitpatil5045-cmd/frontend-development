# Blog Backend (Module 02 - Backend Development)

A Node.js + Express.js REST API with User Registration, User Login and Create Blog, plus a small frontend (in `public/`) connected to the APIs.

## Key objectives covered

1. Backend server using Node.js and Express.js: `server.js`
2. REST APIs for the application: `routes/`
3. APIs for User Registration, User Login, Create Blog
4. Frontend connected to the backend APIs: `public/index.html` (served by Express)

## Setup

```bash
npm install
cp .env.example .env      # then set JWT_SECRET
npm start
```

Open http://localhost:5000

## API

| Method | Endpoint             | Auth   | Body                         |
|--------|----------------------|--------|------------------------------|
| POST   | `/api/auth/register` | none   | `name`, `email`, `password`  |
| POST   | `/api/auth/login`    | none   | `email`, `password`          |
| GET    | `/api/blogs`         | none   | -                            |
| POST   | `/api/blogs`         | Bearer | `title`, `content`           |

Login returns a JWT. Send it as `Authorization: Bearer <token>` to create a blog.

### Example

```bash
curl -X POST localhost:5000/api/auth/register -H "Content-Type: application/json" \
  -d '{"name":"Vishvjit","email":"v@example.com","password":"secret123"}'

curl -X POST localhost:5000/api/auth/login -H "Content-Type: application/json" \
  -d '{"email":"v@example.com","password":"secret123"}'

curl -X POST localhost:5000/api/blogs -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" -d '{"title":"Hello","content":"My first blog"}'
```

## Notes

- Passwords are hashed with bcryptjs; auth uses JWT.
- Data is stored in `data/db.json` (created automatically) so no database is needed. To use MongoDB, replace `db.js` and the data access in `routes/`.

## Deliverables

- GitHub repo: push this folder
- LinkedIn post: share what you built
