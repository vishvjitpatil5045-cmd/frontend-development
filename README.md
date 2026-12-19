# Module 03: Database Integration

Blog application built with Express, EJS and MongoDB (Mongoose).
Timeline: 07/11/2026 to 10/11/2026.

## Key objectives covered

| Objective | Where |
| --- | --- |
| Connect the application with MongoDB | `config/db.js`, called from `server.js` |
| Store user credentials and blog data securely | `models/User.js` (bcrypt, cost 12, `select: false`), `models/Blog.js`, `POST /register` |
| Retrieve and display all blogs from the database | `GET /` in `routes/blogs.js`, `views/index.ejs` |
| Page to view individual blog details | `GET /blogs/:id`, `views/show.ejs` |

Using Supabase instead? Keep the routes and views, and replace `config/db.js` and the two models with Supabase client calls.

## Run it

```bash
npm install
cp .env.example .env      # set MONGODB_URI (local MongoDB or Atlas)
npm run seed              # adds 3 sample blogs
npm run dev               # http://localhost:3000
```

## Routes

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/` | List all blogs |
| GET | `/blogs/:id` | Single blog page |
| GET | `/register` | Registration form |
| POST | `/register` | Create user (password is hashed before saving) |

## Deliverables checklist

- [ ] Push this folder to a GitHub repo (`.env` is git-ignored)
- [ ] Publish a LinkedIn post about the module
- [ ] Submit both links on the Submit Deliverables page
