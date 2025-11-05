# Employee Management System (EMS)

A full-stack EMS with three roles: Employee, HR, and Admin.

## Features
- Authentication (JWT, password hashing, first-login password change)
- Role-based access (Employee, HR, Admin)
- Employee management (add/edit/delete)
- Leave management (apply, approve/reject)
- Attendance tracking
- Notifications (email simulation)
- Profile management
- Admin system stats and HR management

## Tech Stack
- Backend: Node.js, Express, MongoDB, Mongoose
- Frontend: React

## Getting Started

### Initial Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd ems1
```

2. Set up Backend:
```bash
cd backend
npm install
```

3. Create `.env` file:
- Copy `.env.example` to `.env`
- Set your MongoDB URI and JWT secret:
```
MONGO_URI=mongodb://localhost:27017/ems1
JWT_SECRET=your-secure-secret
```

4. Create Initial Admin Account:
```powershell
# PowerShell
$env:ADMIN_EMAIL='admin@ems.com'
$env:ADMIN_PASSWORD='your-secure-password'
node scripts/createAdmin.js
```
```bash
# Linux/Mac
export ADMIN_EMAIL=admin@ems.com
export ADMIN_PASSWORD=your-secure-password
node scripts/createAdmin.js
```

5. Start Backend:
```bash
npm start
```

### Security Notes
- NEVER commit `.env` files to Git
- Always use environment variables for sensitive data
- Change default admin password immediately after first login
- The system enforces password change on first login

```powershell
$env:ADMIN_EMAIL='admin@example.com';
$env:ADMIN_PASSWORD='(your-secret-password)';
node backend/scripts/createAdmin.js
```

If you do not supply passwords via environment variables the scripts will generate random passwords but will NOT display them — you must set the password in the database or provide it via env vars. This avoids exposing secrets in logs or source.

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm start`

## Roles & Permissions

### Employee
- Can view and update own profile
- Apply for leave
- Mark daily attendance
- View attendance and leave status

### HR
- Manage employee profiles (add/edit/remove)
- View all employees and their attendance
- Approve/reject leave requests
- Generate simple reports

### Admin
- Create HR accounts
- Manage system settings
- View overall system stats
- Monitor HR activity

---

See `.github/copilot-instructions.md` for development workflow.
