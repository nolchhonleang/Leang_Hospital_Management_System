# Project Structure

```
Leang_Hospital_Management_System/
  frontend/
    src/
      components/common/
      views/
      stores/
      services/
      router/
  backend/
    src/
      modules/
      middleware/
      config/
      db/
      realtime/
  infra/nginx/
  docs/
  .github/workflows/
```

## Frontend Architecture
- `views/` feature-driven pages for auth, dashboard, patients, appointments, billing, settings
- `stores/` Pinia stores for auth and dashboard analytics
- `services/` Axios REST client and Socket.IO client singleton
- `router/` protected routes and auth guard
- `components/common/` reusable cards and data table

## Backend Architecture
- `modules/*` domain modules grouped by hospital capabilities
- `middleware/*` auth, authorization, rate limit, logging, error handler
- `config/*` environment and database connectivity
- `db/migrations` PostgreSQL schema bootstrap
- `realtime/socket.js` queue/notification realtime messaging

## Clean Architecture Mapping
- **Presentation layer**: Vue views + components + Express routes
- **Application layer**: store actions and route handlers
- **Domain layer**: modular healthcare entities and RBAC rules
- **Infrastructure layer**: PostgreSQL, Docker, Nginx, CI workflow
