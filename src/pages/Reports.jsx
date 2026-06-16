// ─────────────────────────────────────────────
//  CARENEXUS HMS — Reports & Analytics Page
// ─────────────────────────────────────────────
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import {
  Download, Wallet, Users, Calendar, Pill,
  Stethoscope, FlaskConical, BedDouble, UserCheck,
} from 'lucide-react';
import { C } from '../constants/colors.js';
import { REVENUE_DATA, APPT_WEEK } from '../constants/data.js';
import { useStore } from '../store/useStore.js';
import { fmtCurrency } from '../utils/helpers.js';
import { Card, PageHeader, SectionTitle, Btn, StatCard } from '../components/shared/index.jsx';

const REPORT_CARDS = [
  { title:'Daily Revenue Report',       icon:Wallet,      color:C.success,  desc:'Total earnings, payments and outstanding for today.',     type:'PDF'   },
  { title:'Monthly Patient Summary',    icon:Users,       color:C.primary,  desc:'New registrations, active cases and discharge summary.',  type:'Excel' },
  { title:'Appointment Statistics',     icon:Calendar,    color:C.info,     desc:'No-shows, cancellations and completion rates by doctor.', type:'PDF'   },
  { title:'Pharmacy Expiry Report',     icon:Pill,        color:C.danger,   desc:'Medicines expiring within 90 days needing reorder.',      type:'Excel' },
  { title:'Doctor Earnings Report',     icon:Stethoscope, color:C.purple,   desc:'Consultation count and revenue generated per doctor.',    type:'PDF'   },
  { title:'Lab Turnaround Report',      icon:FlaskConical,color:C.warning,  desc:'Test volumes, pending results and TAT performance.',      type:'PDF'   },
  { title:'Bed Occupancy Report',       icon:BedDouble,   color:C.textMid,  desc:'Ward-wise occupancy rates and average length of stay.',   type:'Excel' },
  { title:'Staff Payroll Summary',      icon:UserCheck,   color:C.info,     desc:'Monthly salary disbursements and HR analytics.',          type:'Excel' },
];

export default function Reports() {
  const { patients, appointments, bills } = useStore();

  const totalRev  = bills.filter((b) => b.status === 'Paid').reduce((s, b) => s + b.paid, 0);
  const pendingAmt = bills.filter((b) => b.status !== 'Paid').reduce((s, b) => s + (b.amount - b.paid), 0);

  return (
    <div>
      <PageHeader title="Reports & Analytics" sub="Generate, view and download system reports" />

      {/* Summary KPI */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))', gap:14, marginBottom:20 }}>
        <StatCard label="Total Revenue (2025)" value={fmtCurrency(totalRev)}         icon={Wallet}   color={C.success} trend="+22%" trendUp />
        <StatCard label="Total Patients"       value={String(patients.length)}        icon={Users}    color={C.primary} />
        <StatCard label="Total Appointments"   value={String(appointments.length)}    icon={Calendar} color={C.info} />
        <StatCard label="Outstanding Dues"     value={fmtCurrency(pendingAmt)}        icon={Wallet}   color={C.danger}  sub="pending" />
      </div>

      {/* Charts */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginBottom:20 }}>
        <Card>
          <SectionTitle>Revenue vs Expenses — Full Year (Rs. 000s)</SectionTitle>
          <ResponsiveContainer width="100%" height={210}>
            <AreaChart data={REVENUE_DATA} margin={{ top:5, right:5, bottom:0, left:-10 }}>
              <defs>
                <linearGradient id="rg2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={C.primary} stopOpacity={0.2}/>
                  <stop offset="95%" stopColor={C.primary} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={C.borderLt}/>
              <XAxis dataKey="month" tick={{ fontSize:10, fill:C.textLight }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fontSize:10, fill:C.textLight }} axisLine={false} tickLine={false}/>
              <Tooltip formatter={(v) => [`Rs. ${v}K`, '']}/>
              <Area type="monotone" dataKey="revenue"  name="Revenue"  stroke={C.primary} fill="url(#rg2)" strokeWidth={2} dot={false}/>
              <Area type="monotone" dataKey="expenses" name="Expenses" stroke={C.danger}  fill="none"      strokeWidth={1.5} dot={false} strokeDasharray="5 5"/>
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <SectionTitle>Weekly Appointment Breakdown</SectionTitle>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={APPT_WEEK} margin={{ top:5, right:5, bottom:0, left:-10 }} barSize={14} barGap={3}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.borderLt} vertical={false}/>
              <XAxis dataKey="day" tick={{ fontSize:10, fill:C.textLight }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fontSize:10, fill:C.textLight }} axisLine={false} tickLine={false}/>
              <Tooltip/>
              <Bar dataKey="completed"  name="Completed"  fill={C.primary} radius={[3,3,0,0]}/>
              <Bar dataKey="cancelled"  name="Cancelled"  fill={C.danger}  radius={[3,3,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Report download cards */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(255px,1fr))', gap:13 }}>
        {REPORT_CARDS.map((r, i) => {
          const Icon = r.icon;
          return (
            <Card key={i} hover style={{ display:'flex', flexDirection:'column', gap:14 }}>
              <div style={{ display:'flex', alignItems:'flex-start', gap:12 }}>
                <div style={{ width:42, height:42, borderRadius:10, background:`${r.color}18`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <Icon size={20} color={r.color} />
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700, fontSize:13, color:C.text, lineHeight:1.4 }}>{r.title}</div>
                  <div style={{ fontSize:11, color:C.textLight, marginTop:3, lineHeight:1.5 }}>{r.desc}</div>
                </div>
              </div>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <span style={{ fontSize:11, color:C.textLight, fontWeight:600, background:C.bg, padding:'3px 9px', borderRadius:6 }}>
                  {r.type} format
                </span>
                <Btn size="sm" variant="secondary" icon={Download}>Download</Btn>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
