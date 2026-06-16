// ─────────────────────────────────────────────
//  CARENEXUS HMS — Top Bar
// ─────────────────────────────────────────────
import { useState } from 'react';
import { Bell, Menu } from 'lucide-react';
import { C } from '../../constants/colors.js';
import { Avatar } from '../shared/index.jsx';
import { useStore } from '../../store/useStore.js';

const NAV_LABELS = {
  dashboard:'Dashboard', patients:'Patients', appointments:'Appointments',
  doctors:'Doctors', billing:'Billing', pharmacy:'Pharmacy',
  laboratory:'Laboratory', wards:'Wards & Beds', staff:'Staff (HR)',
  reports:'Reports', settings:'Settings',
};

const NOTIFICATIONS = [
  { msg: 'Low stock: Omeprazole 20mg (22 left)', type: 'warning' },
  { msg: 'Lab result ready: Ahmed Khan — CBC', type: 'info' },
  { msg: 'Appointment in 30 min: Fatima Bibi', type: 'info' },
  { msg: 'Bill overdue: Muhammad Ali — Rs.45,000', type: 'danger' },
];

const NTC = { warning: C.warning, danger: C.danger, info: C.info };

export default function TopBar() {
  const { currentPage, toggleSidebar, role } = useStore();
  const [showNotif, setShowNotif] = useState(false);

  return (
    <header style={{
      height: 60, background: C.card,
      borderBottom: `1px solid ${C.borderLt}`,
      display: 'flex', alignItems: 'center',
      padding: '0 20px', gap: 14,
      position: 'sticky', top: 0, zIndex: 100,
      boxShadow: '0 1px 4px rgba(10,110,110,0.06)',
    }}>
      {/* Hamburger */}
      <button
        onClick={toggleSidebar}
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: C.textMid, display: 'flex', padding: 6, borderRadius: 8,
        }}
      >
        <Menu size={20} />
      </button>

      {/* Page title */}
      <div style={{ flex: 1 }}>
        <span style={{ fontSize: 15, fontWeight: 700, color: C.text }}>
          {NAV_LABELS[currentPage] || 'Dashboard'}
        </span>
      </div>

      {/* Right zone */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>

        {/* Notification bell */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowNotif((v) => !v)}
            style={{
              background: showNotif ? '#EFF8F8' : 'none', border: 'none',
              cursor: 'pointer', color: C.textMid, padding: 8,
              borderRadius: 8, display: 'flex', position: 'relative',
            }}
          >
            <Bell size={19} />
            <span style={{
              position: 'absolute', top: 5, right: 5,
              width: 8, height: 8, background: C.danger,
              borderRadius: '50%', border: `2px solid ${C.card}`,
            }} />
          </button>

          {showNotif && (
            <>
              {/* Backdrop */}
              <div
                style={{ position: 'fixed', inset: 0, zIndex: 149 }}
                onClick={() => setShowNotif(false)}
              />
              <div style={{
                position: 'absolute', right: 0, top: 'calc(100% + 8px)',
                background: C.card, border: `1px solid ${C.borderLt}`,
                borderRadius: 10, width: 300,
                boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                zIndex: 150, overflow: 'hidden',
              }}>
                <div style={{
                  padding: '12px 16px', borderBottom: `1px solid ${C.borderLt}`,
                  fontWeight: 700, fontSize: 13, color: C.text,
                  display: 'flex', alignItems: 'center', gap: 8,
                }}>
                  Notifications
                  <span style={{
                    background: C.dangerBg, color: C.danger,
                    borderRadius: 10, padding: '1px 7px', fontSize: 11,
                  }}>
                    {NOTIFICATIONS.length}
                  </span>
                </div>
                {NOTIFICATIONS.map((n, i) => (
                  <div
                    key={i}
                    style={{
                      padding: '10px 16px',
                      borderBottom: `1px solid ${C.borderLt}`,
                      display: 'flex', gap: 10, alignItems: 'flex-start',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{
                      width: 8, height: 8, borderRadius: '50%',
                      background: NTC[n.type], marginTop: 4, flexShrink: 0,
                    }} />
                    <span style={{ fontSize: 12, color: C.textMid, lineHeight: 1.5 }}>
                      {n.msg}
                    </span>
                  </div>
                ))}
                <div style={{ padding: '10px 16px', textAlign: 'center' }}>
                  <span style={{ fontSize: 12, color: C.primary, fontWeight: 600, cursor: 'pointer' }}>
                    View all notifications →
                  </span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* User */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <Avatar name="Admin User" size={32} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: C.text }}>Admin User</span>
            <span style={{ fontSize: 10, color: C.textLight, textTransform: 'capitalize' }}>
              {role}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
