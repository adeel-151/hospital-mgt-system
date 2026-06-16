// ─────────────────────────────────────────────
//  CARENEXUS HMS — Global State (Zustand)
// ─────────────────────────────────────────────
import { create } from 'zustand';
import {
  PATIENTS, DOCTORS, APPOINTMENTS, BILLS,
  MEDICINES, BEDS, STAFF,
} from '../constants/data.js';

export const useStore = create((set, get) => ({
  // ── Auth ──────────────────────────────────
  user: null,
  role: null,
  isLoggedIn: false,
  login: (role, user) => set({ role, user, isLoggedIn: true }),
  logout: () => set({ role: null, user: null, isLoggedIn: false }),

  // ── Navigation ────────────────────────────
  currentPage: 'dashboard',
  sidebarCollapsed: false,
  setPage: (page) => set({ currentPage: page }),
  toggleSidebar: () =>
    set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),

  // ── Patients ──────────────────────────────
  patients: PATIENTS,
  addPatient:    (p)  => set((s) => ({ patients: [...s.patients, p] })),
  updatePatient: (p)  => set((s) => ({ patients: s.patients.map((x) => (x.id === p.id ? p : x)) })),
  deletePatient: (id) => set((s) => ({ patients: s.patients.filter((x) => x.id !== id) })),

  // ── Doctors ───────────────────────────────
  doctors: DOCTORS,
  addDoctor:    (d)  => set((s) => ({ doctors: [...s.doctors, d] })),
  updateDoctor: (d)  => set((s) => ({ doctors: s.doctors.map((x) => (x.id === d.id ? d : x)) })),
  deleteDoctor: (id) => set((s) => ({ doctors: s.doctors.filter((x) => x.id !== id) })),

  // ── Appointments ──────────────────────────
  appointments: APPOINTMENTS,
  addAppointment:    (a)  => set((s) => ({ appointments: [...s.appointments, a] })),
  updateAppointment: (a)  => set((s) => ({ appointments: s.appointments.map((x) => (x.id === a.id ? a : x)) })),
  deleteAppointment: (id) => set((s) => ({ appointments: s.appointments.filter((x) => x.id !== id) })),

  // ── Bills ─────────────────────────────────
  bills: BILLS,
  addBill:    (b)  => set((s) => ({ bills: [...s.bills, b] })),
  updateBill: (b)  => set((s) => ({ bills: s.bills.map((x) => (x.id === b.id ? b : x)) })),
  deleteBill: (id) => set((s) => ({ bills: s.bills.filter((x) => x.id !== id) })),

  // ── Medicines ─────────────────────────────
  medicines: MEDICINES,
  addMedicine:    (m)  => set((s) => ({ medicines: [...s.medicines, m] })),
  updateMedicine: (m)  => set((s) => ({ medicines: s.medicines.map((x) => (x.id === m.id ? m : x)) })),
  deleteMedicine: (id) => set((s) => ({ medicines: s.medicines.filter((x) => x.id !== id) })),

  // ── Beds ──────────────────────────────────
  beds: BEDS,
  assignBed:    (id, patient, since) =>
    set((s) => ({
      beds: s.beds.map((b) =>
        b.id === id ? { ...b, status: 'Occupied', patient, since } : b
      ),
    })),
  dischargeBed: (id) =>
    set((s) => ({
      beds: s.beds.map((b) =>
        b.id === id ? { ...b, status: 'Available', patient: null, since: null } : b
      ),
    })),

  // ── Staff ─────────────────────────────────
  staff: STAFF,
  addStaff:    (m)  => set((s) => ({ staff: [...s.staff, m] })),
  updateStaff: (m)  => set((s) => ({ staff: s.staff.map((x) => (x.id === m.id ? m : x)) })),
  deleteStaff: (id) => set((s) => ({ staff: s.staff.filter((x) => x.id !== id) })),

  // ── Derived getters ───────────────────────
  getLowStockMeds: () => get().medicines.filter((m) => m.stock < m.threshold),
  getAvailableBeds: () => get().beds.filter((b) => b.status === 'Available'),
  getTodaysAppointments: () => {
    const today = new Date().toISOString().slice(0, 10);
    return get().appointments.filter((a) => a.date === today);
  },
}));
