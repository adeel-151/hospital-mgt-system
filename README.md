# 🏥 CareNexus HMS — Hospital Management System Frontend

> A production-ready, fully functional Hospital Management System frontend built with **React 18**, **Vite**, **Recharts**, **Zustand**, and modern CSS-in-JS styling.

---

## 📁 Project Structure

```
hms-frontend/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx               ← Entry point
    ├── App.jsx                ← Root component + page router
    ├── index.css              ← Global styles + Tailwind
    ├── constants/
    │   ├── colors.js          ← Design tokens
    │   └── data.js            ← Mock data + config
    ├── utils/
    │   └── helpers.js         ← Utility functions
    ├── store/
    │   └── useStore.js        ← Zustand global state
    ├── components/
    │   ├── shared/
    │   │   └── index.jsx      ← Avatar, Badge, Btn, Field, Modal,
    │   │                         Card, Table, StatCard, SearchBar…
    │   └── layout/
    │       ├── Sidebar.jsx    ← Collapsible sidebar nav
    │       └── TopBar.jsx     ← Header with notifications
    └── pages/
        ├── Login.jsx          ← Login with role selection
        ├── Dashboard.jsx      ← KPIs + charts overview
        ├── Patients.jsx       ← Full CRUD patient management
        ├── Doctors.jsx        ← Doctor profiles + cards
        ├── Appointments.jsx   ← Scheduling + status tracking
        ├── Billing.jsx        ← Invoices + itemised bills
        ├── Pharmacy.jsx       ← Medicine inventory + alerts
        ├── Laboratory.jsx     ← Lab test catalog + results
        ├── Wards.jsx          ← Bed grid + admit/discharge
        ├── Staff.jsx          ← HR management
        ├── Reports.jsx        ← Analytics + download center
        └── Settings.jsx       ← Hospital config + preferences
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js **18+** (LTS recommended)
- npm or yarn

### Installation

```bash
# 1. Clone or extract the project
cd hms-frontend

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# → http://localhost:3000
```

### Build for Production

```bash
npm run build        # Output → dist/
npm run preview      # Preview production build
```

---

## 🔐 Demo Login Credentials

| Role            | Password    |
|-----------------|-------------|
| Administrator   | `admin123`  |
| Doctor          | `doc123`    |
| Receptionist    | `rec123`    |
| Pharmacist      | `pharm123`  |
| Lab Technician  | `lab123`    |

---

## 🎨 Design System

| Token        | Value       | Usage                        |
|-------------|-------------|------------------------------|
| Primary     | `#0A6E6E`   | Buttons, sidebar active, links |
| Success     | `#059669`   | Available, Paid, Active       |
| Warning     | `#D97706`   | Pending, Low stock, On Leave  |
| Danger      | `#DC2626`   | Critical, Occupied, Errors    |
| Info        | `#2563EB`   | In Progress, Info badges      |
| Background  | `#EFF8F8`   | Page background               |
| Card        | `#FFFFFF`   | Card/panel surfaces           |
| Sidebar BG  | `#062828`   | Dark teal sidebar             |

**Font:** Plus Jakarta Sans (Google Fonts)

---

## 📦 Key Dependencies

| Package            | Purpose                         |
|--------------------|---------------------------------|
| `react` 18         | UI framework                    |
| `vite` 5           | Build tool / dev server         |
| `recharts` 2       | Charts (Area, Bar, Pie)         |
| `zustand` 4        | Lightweight global state        |
| `react-hot-toast`  | Toast notifications             |
| `lucide-react`     | Icon library                    |
| `react-hook-form`  | Form management (ready to use)  |
| `axios`            | HTTP client (for backend API)   |
| `date-fns`         | Date formatting utilities       |
| `tailwindcss` 3    | Utility classes (optional use)  |

---

## 🔌 Connecting to Backend API

All data currently lives in `src/constants/data.js` as mock data.  
To connect to a real backend:

1. Install axios (already in dependencies)
2. Create `src/services/api.js`:

```js
import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:5000/api' });

// Add auth token interceptor
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('hms_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
```

3. Replace store actions with API calls:

```js
// In useStore.js — replace mock with real API
addPatient: async (p) => {
  const { data } = await api.post('/patients', p);
  set((s) => ({ patients: [...s.patients, data] }));
},
```

---

## 📋 Module Features Summary

| Module        | Features                                                              |
|---------------|-----------------------------------------------------------------------|
| Dashboard     | KPI cards, Revenue chart, Department pie, Weekly appointments, Alerts |
| Patients      | Register, View, Edit, Delete, Filter, Search, Status chips            |
| Doctors       | Card grid, Add/Edit/Delete, Status indicators, Schedule               |
| Appointments  | Book, Edit, Cancel, Status counter tabs, Type filter                  |
| Billing       | Itemised invoices, Tax/Discount calc, Status filter, View detail      |
| Pharmacy      | Inventory table, Low stock alerts, Expiry warnings, CRUD              |
| Laboratory    | Test catalog, Assign test, Results list, Department breakdown         |
| Wards         | Visual bed grid, Admit patient, Discharge, Occupancy bar              |
| Staff (HR)    | Directory, Add/Edit/Delete, Role filter, Payroll summary              |
| Reports       | Analytics charts, 8 downloadable report types                         |
| Settings      | Hospital config, Financial settings, Notification toggles             |

---

## 🤝 Backend Integration Notes

Expected REST endpoints:

```
POST   /api/auth/login
GET    /api/patients
POST   /api/patients
PUT    /api/patients/:id
DELETE /api/patients/:id
GET    /api/doctors
POST   /api/appointments
GET    /api/bills
POST   /api/bills
GET    /api/medicines
GET    /api/beds
GET    /api/staff
```

---

## 📄 License

MIT License — Free to use for learning and production.

---

Built with ❤️ — CareNexus HMS v1.0.0
