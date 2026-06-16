// ─────────────────────────────────────────────
//  CARENEXUS HMS — Sidebar
// ─────────────────────────────────────────────
import {
  LayoutDashboard, Users, Calendar, Stethoscope, Receipt,
  Pill, FlaskConical, BedDouble, UserCheck, BarChart3,
  Settings, LogOut, Heart, ChevronRight,
} from 'lucide-react';
import { C } from '../../constants/colors.js';
import { useStore } from '../../store/useStore.js';

const NAV_ICONS = {
  dashboard:    LayoutDashboard,
  patients:     Users,
  appointments: Calendar,
  doctors:      Stethoscope,
  billing:      Receipt,
  pharmacy:     Pill,
  laboratory:   FlaskConical,
  wards:        BedDouble,
  staff:        UserCheck,
  reports:      BarChart3,
  settings:     Settings,
};

const NAV_ITEMS = [
  { key:'dashboard',    label:'Dashboard',    group:'Main' },
  { key:'patients',     label:'Patients',     group:'Main' },
  { key:'appointments', label:'Appointments', group:'Main' },
  { key:'doctors',      label:'Doctors',      group:'Main' },
  { key:'billing',      label:'Billing',      group:'Finance' },
  { key:'pharmacy',     label:'Pharmacy',     group:'Clinical' },
  { key:'laboratory',   label:'Laboratory',   group:'Clinical' },
  { key:'wards',        label:'Wards & Beds', group:'Clinical' },
  { key:'staff',        label:'Staff (HR)',   group:'Admin' },
  { key:'reports',      label:'Reports',      group:'Admin' },
  { key:'settings',     label:'Settings',     group:'Admin' },
];

export default function Sidebar() {
  const { currentPage, setPage, sidebarCollapsed, role, logout } = useStore();
  const c = sidebarCollapsed;

  return (
    <aside style={{
      width: c ? 64 : 236,
      background: C.sb,
      display: 'flex', flexDirection: 'column',
      height: '100vh', flexShrink: 0,
      transition: 'width 0.24s cubic-bezier(0.4,0,0.2,1)',
      overflow: 'hidden',
    }}>
      {/* Logo */}
      <div style={{
        padding: c ? '18px 0' : '18px 16px',
        display: 'flex', alignItems: 'center', gap: 10,
        borderBottom: `1px solid ${C.sbBorder}`,
        minHeight: 64, justifyContent: c ? 'center' : 'flex-start',
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: C.sbActive, display: 'flex',
          alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <Heart size={18} color="#fff" fill="#fff" />
        </div>
        {!c && (
          <div>
            <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', lineHeight: 1 }}>
              CareNexus
            </div>
            <div style={{ fontSize: 10, color: C.sbText, marginTop: 2 }}>Hospital System</div>
          </div>
        )}
      </div>

      {/* Role badge */}
      {!c && (
        <div style={{ padding: '10px 14px', borderBottom: `1px solid ${C.sbBorder}` }}>
          <div style={{
            background: 'rgba(255,255,255,0.07)',
            borderRadius: 8, padding: '7px 10px',
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#10B981', flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 10, color: C.sbText }}>Logged in as</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#fff', textTransform: 'capitalize' }}>
                {role}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Nav items */}
      <nav style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>
        {NAV_ITEMS.map((item) => {
          const Icon = NAV_ICONS[item.key];
          const active = currentPage === item.key;
          return (
            <button
              key={item.key}
              onClick={() => setPage(item.key)}
              title={c ? item.label : undefined}
              style={{
                width: '100%', display: 'flex', alignItems: 'center',
                gap: 10, padding: c ? '11px 0' : '10px 16px',
                justifyContent: c ? 'center' : 'flex-start',
                background: active ? C.sbActive : 'transparent',
                border: 'none', cursor: 'pointer', outline: 'none',
                color: active ? '#fff' : C.sbText,
                fontSize: 13, fontWeight: active ? 700 : 500,
                transition: 'all 0.12s',
                borderLeft: active ? '3px solid #fff' : '3px solid transparent',
              }}
            >
              {Icon && <Icon size={17} />}
              {!c && <span style={{ flex: 1, textAlign: 'left' }}>{item.label}</span>}
              {!c && active && <ChevronRight size={13} style={{ opacity: 0.6 }} />}
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <button
        onClick={logout}
        style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: c ? '16px 0' : '14px 16px',
          justifyContent: c ? 'center' : 'flex-start',
          background: 'transparent', border: 'none', cursor: 'pointer',
          color: C.sbText, fontSize: 13, fontFamily: 'inherit',
          borderTop: `1px solid ${C.sbBorder}`, transition: 'color 0.15s',
        }}
      >
        <LogOut size={17} />
        {!c && <span>Logout</span>}
      </button>
    </aside>
  );
}
