// Demo logins that work without a backend. Active only when
// REACT_APP_DEMO_MODE=true (e.g. in .env.local); leave it unset in production.
export const DEMO_MODE = process.env.REACT_APP_DEMO_MODE === "true";

const DEMO_USERS = [
  { id: 1, role: "CANDIDATE", name: "Demo Candidate", email: "candidate@example.com", password: "Candidate@123" },
  { id: 2, role: "EMPLOYEE", name: "Demo Employee", email: "employee@example.com", password: "Employee@123" },
  { id: 3, role: "VENDOR", name: "Demo Vendor", email: "vendor@example.com", password: "Vendor@123" },
  { id: 4, role: "ADMIN", name: "Demo Admin", email: "admin@example.com", password: "Admin@123" },
  { id: 5, role: "SUPER_ADMIN", name: "Demo Super Admin", email: "superadmin@example.com", password: "SuperAdmin@123" },
];

// Returns the same shape as POST /auth/login, or null if there is no match.
export const demoLogin = (username, password) => {
  if (!DEMO_MODE) return null;

  const user = DEMO_USERS.find(
    (u) => u.email === username.trim().toLowerCase() && u.password === password
  );
  if (!user) return null;

  const { password: _password, ...data } = user;
  return { ...data, token: "demo-token" };
};
