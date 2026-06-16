// ─────────────────────────────────────────────
//  CARENEXUS HMS — Root App Component
// ─────────────────────────────────────────────
import { useStore } from './store/useStore.js';
import LoginPage   from './pages/Login.jsx';
import Sidebar     from './components/layout/Sidebar.jsx';
import TopBar      from './components/layout/TopBar.jsx';
import Dashboard   from './pages/Dashboard.jsx';
import Patients    from './pages/Patients.jsx';
import Doctors     from './pages/Doctors.jsx';
import Appointments from './pages/Appointments.jsx';
import Billing     from './pages/Billing.jsx';
import Pharmacy    from './pages/Pharmacy.jsx';
import Laboratory  from './pages/Laboratory.jsx';
import Wards       from './pages/Wards.jsx';
import Staff       from './pages/Staff.jsx';
import Reports     from './pages/Reports.jsx';
import Settings    from './pages/Settings.jsx';

// Page registry — add new pages here
const PAGES = {
  dashboard:    <Dashboard />,
  patients:     <Patients />,
  appointments: <Appointments />,
  doctors:      <Doctors />,
  billing:      <Billing />,
  pharmacy:     <Pharmacy />,
  laboratory:   <Laboratory />,
  wards:        <Wards />,
  staff:        <Staff />,
  reports:      <Reports />,
  settings:     <Settings />,
};

export default function App() {
  const { isLoggedIn, currentPage } = useStore();

  if (!isLoggedIn) return <LoginPage />;

  return (
    <div style={{
      display:     'flex',
      height:      '100vh',
      overflow:    'hidden',
      fontFamily:  "'Plus Jakarta Sans', system-ui, sans-serif",
      background:  '#EFF8F8',
      color:       '#0D2929',
    }}>
      {/* Fixed sidebar */}
      <Sidebar />

      {/* Main content area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <TopBar />

        <main
          key={currentPage}                         /* re-mount on navigation = fade-in effect */
          style={{
            flex:      1,
            overflowY: 'auto',
            padding:   '22px 24px',
            background:'#EFF8F8',
            animation: 'pageIn 0.2s ease',
          }}
        >
          <style>{`
            @keyframes pageIn {
              from { opacity: 0; transform: translateY(6px); }
              to   { opacity: 1; transform: translateY(0); }
            }
          `}</style>
          {PAGES[currentPage] ?? <Dashboard />}
        </main>
      </div>
    </div>
  );
}
