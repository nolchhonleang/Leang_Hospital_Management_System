# Leang Hospital Management System (LHMS)

Professional enterprise full-stack Hospital Management System built with Vue 3, Node.js/Express, PostgreSQL, Socket.IO, and Docker.

**Developer:** Nol Chhonleang

## Why This Project
Leang Hospital Management System is designed for modern healthcare operations with secure authentication, role-based workflows, real-time queue updates, clinical records, appointment management, and billing analytics.

## Core Features
- Multi-role authentication (Admin, Doctor, Nurse, Receptionist)
- Role-based access control (RBAC)
- Enterprise dashboard with charts and KPIs
- Patient management with search and pagination
- Appointment scheduling and tracking
- Electronic Medical Records (EMR)
- Billing and payment workflows
- Real-time queue updates via Socket.IO
- Notification center and activity timeline
- Responsive UX for desktop, tablet, and mobile

## Tech Stack
- **Frontend:** Vue 3 + Vite + Pinia + Vuetify + Tailwind CSS
- **Backend:** Node.js + Express.js + Socket.IO
- **Database:** PostgreSQL
- **Security:** JWT, bcrypt, helmet, rate limiting, validation middleware
- **Infrastructure:** Docker, Docker Compose, Nginx
- **CI:** GitHub Actions

## Project Structure
- `frontend/` - SPA, reusable components, role-based navigation, responsive UI
- `backend/` - REST APIs, middleware, modules, migrations, seeds
- `infra/nginx/` - reverse proxy
- `docs/` - API docs, ERD, architecture notes

## Quick Start
1. Install Docker Desktop
2. Open project root:
   - `E:\Leang_Hospital_Management_System\Leang_Hospital_Management_System`
3. Start services:
   - `docker compose up --build -d`
4. Seed demo data:
   - `docker exec -it leang_backend npm run db:seed`
5. Open:
   - App: `http://localhost`
   - API health: `http://localhost/api/v1/health`

## Demo Accounts
- Admin: `admin@leanghospital.com` / `Admin@123`
- Doctor: `doctor@leanghospital.com` / `Doctor@123`
- Nurse: `nurse@leanghospital.com` / `Nurse@123`
- Receptionist: `receptionist@leanghospital.com` / `Reception@123`

## API Summary
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`
- `GET/POST /api/v1/patients`
- `GET/POST /api/v1/appointments`
- `GET/POST /api/v1/billing`
- `GET/POST /api/v1/medical-records`
- `GET /api/v1/doctors`
- `GET /api/v1/analytics/dashboard`
- `POST /api/v1/queue/update`

## Professional Improvements Included
- Responsive mobile navigation and adaptive data views
- Unified toast notifications and API error feedback
- Validation middleware for required request fields
- Branded metadata and SEO-ready static files
- Clean modular architecture for scaling to large teams

## SEO and Personal Branding Notes
This project is branded with developer metadata for **Nol Chhonleang**.
To appear in Google search results with your name, you must:
1. Deploy this project to a public domain
2. Keep `robots.txt` and `sitemap.xml` accessible
3. Submit your site in Google Search Console
4. Wait for indexing and recrawling

## License
This project is licensed under the MIT License. See `LICENSE` for details.

---
Built and maintained by **Nol Chhonleang**.
![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)
![alt text](image-3.png)