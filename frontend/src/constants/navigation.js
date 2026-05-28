export const navItems = [
  { title: "Dashboard", icon: "mdi-view-dashboard", to: "/", roles: ["admin", "doctor", "nurse", "receptionist", "patient"] },
  { title: "Patients", icon: "mdi-account-group", to: "/patients", roles: ["admin", "doctor", "nurse", "receptionist"] },
  { title: "Appointments", icon: "mdi-calendar-clock", to: "/appointments", roles: ["admin", "doctor", "nurse", "receptionist", "patient"] },
  { title: "Medical Records", icon: "mdi-file-document", to: "/medical-records", roles: ["admin", "doctor", "nurse"] },
  { title: "Billing", icon: "mdi-cash-register", to: "/billing", roles: ["admin", "receptionist"] },
  { title: "Live Queue", icon: "mdi-format-list-numbered", to: "/queue", roles: ["admin", "doctor", "nurse", "receptionist"] },
  { title: "Settings", icon: "mdi-cog", to: "/settings", roles: ["admin", "doctor", "nurse", "receptionist", "patient"] }
];

export function getNavForRole(role) {
  return navItems.filter((item) => item.roles.includes(role || "admin"));
}

export const roleLabels = {
  admin: "Administrator",
  doctor: "Doctor",
  nurse: "Nurse",
  receptionist: "Receptionist",
  patient: "Patient"
};
