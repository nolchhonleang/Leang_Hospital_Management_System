# API Documentation

Base URL: `/api/v1`

## Authentication
- `POST /auth/login` -> Login and return JWT

## Patients
- `GET /patients` -> List patients (admin/doctor/nurse/receptionist)
- `POST /patients` -> Create patient (admin/receptionist)

## Appointments
- `GET /appointments` -> List appointments
- `POST /appointments` -> Create appointment

## Billing
- `GET /billing` -> List payments/invoices

## Analytics
- `GET /analytics/dashboard` -> KPI metrics for dashboard

## Queue
- `POST /queue/update` -> Emit real-time queue updates via Socket.IO
