// ─────────────────────────────────────────────
//  CARENEXUS HMS — Dashboard
// ─────────────────────────────────────────────
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import {
  Users, Wallet, BedDouble, Calendar,
  AlertTriangle, TrendingUp,
} from 'lucide-react';
import { C } from '../constants/colors.js';
import { REVENUE_DATA, APPT_WEEK, DEPT_DATA } from '../constants/data.js';
import { useStore } from '../store/useStore.js';
import { fmtCurrency, fmtDate } from '../utils/helpers.js';
import {
  Card, SectionTitle, StatCard, Badge, Avatar, Table,
} from '../components/shared/index.jsx';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: C.card, border: `1px solid ${C.border}`,
      borderRadius: 8, padding: '9px 13px', fontSize: 12,
      boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
    }}>
      <div style={{ fontWeight: 700, marginBottom: 5, color: C.text }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, marginBottom: 2 }}>
          {p.name}: {p.value}
        </div>
      ))}
    </div>
  );
}

export default function Dashboard() {
  const { patients, medicines, appointments, beds } = useStore();
  const lowStock = medicines.filter((m) => m.stock < m.threshold);
  const occupied = beds.filter((b) => b.status === 'Occupied').length;

  const STATS = [
    {
      label: 'Patients Today', value: '47', sub: 'vs yesterday',
      trend: '+12%', trendUp: true, icon: Users, color: C.primary,
    },
    {
      label: 'Revenue Today', value: 'Rs.1.8L', sub: 'vs yesterday',
      trend: '+8%', trendUp: true, icon: Wallet, color: C.success,
    },
    {
      label: 'Bed Occupancy',
      value: `${Math.round((occupied / beds.length) * 100)}%`,
      sub: `${occupied}/${beds.length} beds`,
      trend: '+5%', trendUp: false, icon: BedDouble, color: C.warning,
    },
    {
      label: 'Appointments', value: String(appointments.length),
      sub: `${appointments.filter((a) => a.status === 'Pending').length} pending`,
      trend: '+15%', trendUp: true, icon: Calendar, color: C.info,
    },
  ];

  return (
    <div>
      {/* Stats row */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 14, marginBottom: 20,
      }}>
        {STATS.map((s, i) => <StatCard key={i} {...s} />)}
      </div>

      {/* Revenue + Dept chart */}
      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 14, marginBottom: 14 }}>
        <Card>
          <SectionTitle action={<Badge label="2025" />}>
            Revenue &amp; Expenses — 2025 (Rs. 000s)
          </SectionTitle>
          <ResponsiveContainer width="100%" height={210}>
            <AreaChart data={REVENUE_DATA} margin={{ top: 5, right: 5, bottom: 0, left: -10 }}>
              <defs>
                <linearGradient id="rg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={C.primary} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={C.primary} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="eg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={C.danger} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={C.danger} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={C.borderLt} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: C.textLight }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: C.textLight }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" name="Revenue" stroke={C.primary} fill="url(#rg)" strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="expenses" name="Expenses" stroke={C.danger} fill="url(#eg)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <SectionTitle>Patients by Department</SectionTitle>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={DEPT_DATA} cx="50%" cy="50%" innerRadius={52} outerRadius={86} dataKey="value" paddingAngle={3}>
                {DEPT_DATA.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip formatter={(v) => [`${v}%`, '']} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 6 }}>
            {DEPT_DATA.map((d, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                <div style={{ width: 9, height: 9, borderRadius: 2, background: d.color, flexShrink: 0 }} />
                <span style={{ color: C.textMid, flex: 1 }}>{d.name}</span>
                <span style={{ fontWeight: 700, color: C.text }}>{d.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Appointments + Low stock */}
      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 14, marginBottom: 14 }}>
        <Card>
          <SectionTitle>Weekly Appointments</SectionTitle>
          <ResponsiveContainer width="100%" height={190}>
            <BarChart data={APPT_WEEK} margin={{ top: 5, right: 5, bottom: 0, left: -10 }} barSize={13} barGap={3}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.borderLt} vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: C.textLight }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: C.textLight }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar dataKey="completed"  name="Completed"  fill={C.primary}       radius={[3,3,0,0]} />
              <Bar dataKey="scheduled"  name="Scheduled"  fill={C.primary+'40'}  radius={[3,3,0,0]} />
              <Bar dataKey="cancelled"  name="Cancelled"  fill={C.danger}        radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <SectionTitle>⚠️ Low Stock Alerts</SectionTitle>
          {lowStock.length === 0 ? (
            <p style={{ color: C.textLight, fontSize: 13 }}>All stocks are adequate.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {lowStock.map((m) => (
                <div key={m.id} style={{
                  background: C.warningBg, borderRadius: 8,
                  padding: '9px 12px', borderLeft: `3px solid ${C.warning}`,
                }}>
                  <div style={{ fontWeight: 700, fontSize: 12, color: C.text }}>{m.name}</div>
                  <div style={{ fontSize: 11, color: C.warning, marginTop: 2, fontWeight: 600 }}>
                    {m.stock} units · Min threshold: {m.threshold}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Recent patients */}
      <Card pad="0">
        <div style={{ padding: '14px 18px', borderBottom: `1px solid ${C.borderLt}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <SectionTitle>Recent Patients</SectionTitle>
          <Badge label={`${patients.length} total`} />
        </div>
        <Table
          cols={[
            { key:'id',        label:'ID',         render:(r) => <span style={{ fontFamily:'monospace', fontSize:11, color:C.primary, fontWeight:700 }}>{r.id}</span> },
            { key:'name',      label:'Name',       render:(r) => <div style={{ display:'flex', alignItems:'center', gap:9 }}><Avatar name={r.name} size={30}/><span style={{ fontWeight:600 }}>{r.name}</span></div> },
            { key:'age',       label:'Age/Sex',    render:(r) => `${r.age} / ${r.gender[0]}` },
            { key:'blood',     label:'Blood',      render:(r) => <span style={{ fontWeight:700, color:C.primary }}>{r.blood}</span> },
            { key:'status',    label:'Status',     render:(r) => <Badge label={r.status} /> },
            { key:'lastVisit', label:'Last Visit', render:(r) => fmtDate(r.lastVisit) },
            { key:'doctor',    label:'Doctor',     render:(r) => <span style={{ fontSize:12 }}>{r.doctor}</span> },
          ]}
          rows={patients.slice(0, 8)}
        />
      </Card>
    </div>
  );
}
