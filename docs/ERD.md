# Entity Relationship Diagram (Textual)

- users (1) ----< notifications (many)
- users (1) ----< audit_logs (many)
- patients (1) ----< appointments (many)
- doctors (1) ----< appointments (many)
- appointments (1) ----< prescriptions (many)
- patients (1) ----< prescriptions (many)
- doctors (1) ----< prescriptions (many)
- patients (1) ----< medical_records (many)
- patients (1) ----< payments (many)
- rooms (1) ----< beds (many)

```mermaid
erDiagram
  USERS ||--o{ NOTIFICATIONS : receives
  USERS ||--o{ AUDIT_LOGS : creates
  PATIENTS ||--o{ APPOINTMENTS : books
  DOCTORS ||--o{ APPOINTMENTS : handles
  APPOINTMENTS ||--o{ PRESCRIPTIONS : generates
  PATIENTS ||--o{ PRESCRIPTIONS : has
  DOCTORS ||--o{ PRESCRIPTIONS : issues
  PATIENTS ||--o{ MEDICAL_RECORDS : owns
  PATIENTS ||--o{ PAYMENTS : pays
  ROOMS ||--o{ BEDS : contains
```
