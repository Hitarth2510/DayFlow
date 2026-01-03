# PROJECT: DAYFLOW – HUMAN RESOURCE MANAGEMENT SYSTEM (HRMS)

You are building a FULLY FUNCTIONAL frontend for an HRMS called **Dayflow**.
This project MUST strictly follow the provided wireframes and requirements.
DO NOT invent features, DO NOT rename fields, DO NOT redesign layouts.

Tech stack is FIXED and NON-NEGOTIABLE.

---

## STEP 0 — TECH & UI CONSTRAINTS (MANDATORY)

- Framework: Next.js (App Router)
- Language: TypeScript
- Styling: Tailwind CSS
- UI Libraries (MUST USE):
  - shadcn/ui (Tabs, Table, Button, Input, Dialog, Select)
  - 21st.dev UI patterns (layout polish only)
- State: React state + hooks
- Auth state: role-based (`ADMIN`, `HR`, `EMPLOYEE`)
- No backend implementation required, but frontend MUST be backend-ready.

DO NOT:
- Use random UI libraries
- Use calendar-heavy UI
- Add dashboards not in wireframes

---

## STEP 1 — ROLE MODEL (LOCKED)

Roles:
- ADMIN / HR
- EMPLOYEE

Rules:
- Only ADMIN/HR can sign up
- EMPLOYEES CANNOT sign up
- EMPLOYEES only sign in

---

## STEP 2 — AUTHENTICATION FLOW

### SIGN UP (ADMIN / HR ONLY)
Fields:
- Company Name
- Upload Company Logo
- Name
- Email
- Phone
- Password
- Confirm Password

Behavior:
- Creates company + HR/Admin account
- Redirects to Admin Dashboard

---

### SIGN IN (EMPLOYEES + ADMIN/HR)

Employees sign in using:
- Auto-generated Login ID
- Password

Login ID format:
[CompanyCode][FirstInitial+LastInitial][Year][Serial]
Example: OIJD20220001

Password:
- Auto-generated initially
- User can change later

---

## STEP 3 — GLOBAL LAYOUT (ALL PAGES)

Header:
- Company Logo (left)
- Tabs:
  - Employees
  - Attendance
  - Time Off
- Profile Avatar (right)
  - Dropdown:
    - My Profile
    - Log Out

Layout must be identical across all pages.

---

## STEP 4 — DASHBOARD LANDING

### EMPLOYEE LANDING
- No employee list
- Goes directly to Attendance or My Profile

### ADMIN / HR LANDING
- Employee cards grid
- Each card:
  - Avatar
  - Name
  - Attendance status indicator
- Clicking card opens employee profile (view mode)

---

## STEP 5 — MY PROFILE (ADMIN)

Tabs:
- Resume
- Private Info
- Salary Info (EDITABLE)
- Security

### Salary Info (ADMIN ONLY – EDITABLE)
Fields:
- Monthly Wage
- Yearly Wage
- Working days per week
- Break time

Salary Components (AUTO-CALCULATED):
- Basic Salary (% of wage)
- HRA (% of Basic)
- Standard Allowance
- Performance Bonus (%)
- Leave Travel Allowance (%)
- Fixed Allowance = Wage − Sum(all above)

Deductions:
- PF (Employee + Employer, % of Basic)
- Professional Tax (fixed)

Rules:
- Auto-recalculate on wage change
- Total components must NOT exceed wage
- Fixed Allowance auto-adjusts
- Admin can save changes

---

## STEP 6 — MY PROFILE (EMPLOYEE)

Tabs:
- Resume
- Private Info
- Salary Info (READ-ONLY)
- Security

Rules:
- Salary Info visible but DISABLED
- Same layout as Admin
- No edit buttons
- Employee can edit limited personal fields only

---

## STEP 7 — ATTENDANCE (EMPLOYEE)

Default view:
- Current month
- Day-wise list

Top summary:
- Count of days present
- Leaves count
- Total working days

Table columns:
- Date
- Check In
- Check Out
- Work Hours
- Extra Hours

Rules:
- Read-only
- Only self data
- No editing

---

## STEP 8 — ATTENDANCE (ADMIN / HR)

View:
- Day-wise attendance for ALL employees
- Default = current day

Controls:
- Previous / Next day
- Date selector
- Search employee

Table columns:
- Employee
- Check In
- Check Out
- Work Hours
- Extra Hours

Rules:
- View-only
- Admin does NOT check in/out

---

## STEP 9 — CHECK IN / CHECK OUT (EMPLOYEE)

Employee can:
- Click Check In
- Click Check Out

Effects:
- Attendance record created
- Reflected in Admin & Employee attendance views
- Used for payroll later

---

## STEP 10 — TIME OFF (EMPLOYEE)

View:
- Only own requests

Top:
- Paid Time Off (Available days)
- Sick Time Off (Available days)

Table:
- Name
- Start Date
- End Date
- Time Off Type
- Status

NEW button opens modal:
- Employee (auto-filled)
- Time Off Type (Paid / Sick / Unpaid)
- Date range
- Allocation (auto-calculated)
- Attachment (required for Sick Leave)
- Submit / Discard

Rules:
- Status starts as Pending
- Cannot edit after submit

---

## STEP 11 — TIME OFF (ADMIN / HR)

View:
- ALL employee requests

Top:
- Paid & Sick availability blocks
- Search bar

Table:
- Employee Name
- Start Date
- End Date
- Time Off Type
- Status
- Actions

Actions:
- Approve (green)
- Reject (red)

Rules:
- Only Admin/HR see actions
- Once approved/rejected, status updates everywhere
- Same request object for Employee & Admin

---

## STEP 12 — STATUS SYNC & PERMISSION ENFORCEMENT

Rules:
- Employee sees ONLY own data
- Admin/HR sees ALL data
- Approval/Rejection instantly reflects in Employee UI
- No CSS-only hiding
- Enforce role checks in logic & routing

---

## FINAL RULES (NON-NEGOTIABLE)

- Follow wireframes EXACTLY
- Do not invent UI or features
- Do not rename fields
- Respect role permissions strictly
- Use shadcn/ui components everywhere
- Build clean, enterprise-grade UI

END OF PROMPT