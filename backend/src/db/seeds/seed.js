import bcrypt from "bcrypt";
import { runQuery } from "../../config/db.js";

async function upsertUser(fullName, email, role, password) {
  const passwordHash = await bcrypt.hash(password, 10);
  await runQuery(
    `INSERT INTO users(full_name, email, password_hash, role)
     VALUES($1,$2,$3,$4)
     ON CONFLICT(email) DO UPDATE SET full_name = EXCLUDED.full_name, password_hash = EXCLUDED.password_hash, role = EXCLUDED.role`,
    [fullName, email, passwordHash, role]
  );
}

async function seed() {
  await upsertUser("System Admin", "admin@leanghospital.com", "admin", "Admin@123");
  await upsertUser("Dr. Sok Dara", "doctor@leanghospital.com", "doctor", "Doctor@123");
  await upsertUser("Nurse Sophea", "nurse@leanghospital.com", "nurse", "Nurse@123");
  await upsertUser("Receptionist Kim", "receptionist@leanghospital.com", "receptionist", "Reception@123");

  await runQuery(
    `INSERT INTO doctors(full_name, specialization, phone)
     VALUES
       ('Dr. Sok Dara','Cardiology','012345678'),
       ('Dr. Lim Mei','Pediatrics','012345679'),
       ('Dr. Heng Vuthy','Orthopedics','012345680')
     ON CONFLICT DO NOTHING`
  );

  await runQuery(
    `INSERT INTO patients(mrn, full_name, dob, gender, phone) VALUES
      ('MRN-0001','Chan Vanna','1995-01-15','female','098765432'),
      ('MRN-0002','Pich Ratha','1988-06-22','male','098765433'),
      ('MRN-0003','Srey Neang','2001-11-03','female','098765434'),
      ('MRN-0004','Vannak Chea','1975-03-09','male','098765435')
     ON CONFLICT(mrn) DO NOTHING`
  );

  await runQuery(
    `INSERT INTO rooms(room_number, ward, type, status) VALUES
      ('R-101','General','Standard','available'),
      ('R-102','General','Standard','available'),
      ('ICU-01','ICU','Critical','occupied')
     ON CONFLICT(room_number) DO NOTHING`
  );

  const doctor = await runQuery("SELECT id FROM doctors LIMIT 1");
  const patients = await runQuery("SELECT id FROM patients LIMIT 3");
  const admin = await runQuery("SELECT id FROM users WHERE email = 'admin@leanghospital.com' LIMIT 1");

  if (doctor.rows[0] && patients.rows.length) {
    for (const [index, patient] of patients.rows.entries()) {
      await runQuery(
        `INSERT INTO appointments(patient_id, doctor_id, scheduled_at, reason, status)
         SELECT $1, $2, NOW() + ($3 || ' days')::interval, $4, 'scheduled'
         WHERE NOT EXISTS (
           SELECT 1 FROM appointments WHERE patient_id = $1 AND doctor_id = $2 AND reason = $4
         )`,
        [patient.id, doctor.rows[0].id, String(index + 1), `Routine checkup ${index + 1}`]
      );
    }
  }

  if (patients.rows[0]) {
    await runQuery(
      `INSERT INTO payments(patient_id, amount, status)
       SELECT $1, 120.50, 'paid'
       WHERE NOT EXISTS (SELECT 1 FROM payments WHERE patient_id = $1 AND amount = 120.50)`,
      [patients.rows[0].id]
    );
    await runQuery(
      `INSERT INTO payments(patient_id, amount, status)
       SELECT $1, 85.00, 'pending'
       WHERE NOT EXISTS (SELECT 1 FROM payments WHERE patient_id = $1 AND amount = 85.00)`,
      [patients.rows[1]?.id || patients.rows[0].id]
    );
  }

  if (patients.rows[0]) {
    await runQuery(
      `INSERT INTO medical_records(patient_id, diagnosis, treatment_plan)
       SELECT $1, 'Hypertension', 'Daily monitoring and medication'
       WHERE NOT EXISTS (SELECT 1 FROM medical_records WHERE patient_id = $1 AND diagnosis = 'Hypertension')`,
      [patients.rows[0].id]
    );
  }

  if (admin.rows[0]) {
    await runQuery(
      `INSERT INTO notifications(user_id, title, message)
       SELECT $1, 'System Ready', 'Leang HMS enterprise stack is online.'
       WHERE NOT EXISTS (SELECT 1 FROM notifications WHERE user_id = $1 AND title = 'System Ready')`,
      [admin.rows[0].id]
    );
  }

  console.log("Seed completed with multi-role demo data.");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
