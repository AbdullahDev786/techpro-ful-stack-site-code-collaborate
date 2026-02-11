# Practice Backend

Minimal Express + MongoDB backend for the project.

Requirements

- Node 18+ and npm
- MongoDB running locally or a hosted connection string

Setup

1. Install dependencies

```bash
cd server
npm install
```

2. Create `.env` (see `.env.example`) and start

```bash
npm run dev
```

Endpoints

- `POST /api/auth/login` - login with `{ username, password }` returns `{ token }`
- `GET /api/auth/me` - get current user (requires Bearer token)
- `GET /api/services` - list public services
- `POST /api/services` - create service (requires auth)

Environment

See `.env.example` for recommended variables.

Docker

Build and run with Docker Compose (starts Mongo + server):

```bash
docker-compose up --build
```

Or build only the server image:

```bash
cd server
docker build -t practice-backend .
docker run -e MONGO_URI="mongodb://host.docker.internal:27017/practice_db" -p 5000:5000 practice-backend
```
