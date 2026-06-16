// ─────────────────────────────────────────────
//  CARENEXUS HMS — Settings Page
// ─────────────────────────────────────────────
import { useState } from 'react';
import {
  Building2, Wallet, Shield, CheckCircle2,
  Stethoscope, UserCheck, Pill, Microscope,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { C } from '../constants/colors.js';
import { Card, SectionTitle, Field, Btn, PageHeader, Divider } from '../components/shared/index.jsx';

const ROLE_LIST = [
  { key:'admin',     label:'Administrator',  color:'#0A6E6E', Icon:Shield      },
  { key:'doctor',    label:'Doctor',         color:'#2563EB', Icon:Stethoscope },
  { key:'reception', label:'Receptionist',   color:'#059669', Icon:UserCheck   },
  { key:'pharmacy',  label:'Pharmacist',     color:'#D97706', Icon:Pill        },
  { key:'lab',       label:'Lab Technician', color:'#7C3AED', Icon:Microscope  },
];

export default function Settings() {
  const [hosp, setHosp] = useState({
    name:    'CareNexus General Hospital',
    address: 'University Road, Peshawar, KPK, Pakistan',
    phone:   '+92-91-1234567',
    email:   'info@carenexus.pk',
    website: 'www.carenexus.pk',
    regNo:   'PMC-2015-KPK-001',
    tax:     '16',
    currency:'Rs.',
    logo:    '',
  });
  const sh = (k, v) => setHosp((h) => ({ ...h, [k]: v }));

  const save = () => { toast.success('Settings saved successfully!'); };
  const reset = () => { toast('Settings reset to default.'); };

  return (
    <div>
      <PageHeader title="System Settings" sub="Configure hospital information and system preferences" />

      <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:16, alignItems:'start' }}>
        {/* Left — forms */}
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>

          {/* Hospital Info */}
          <Card>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18, paddingBottom:12, borderBottom:`1px solid ${C.borderLt}` }}>
              <div style={{ width:36, height:36, borderRadius:8, background:`${C.primary}15`, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Building2 size={18} color={C.primary} />
              </div>
              <span style={{ fontSize:15, fontWeight:700, color:C.text }}>Hospital Information</span>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:13 }}>
              <div style={{ gridColumn:'1/-1' }}>
                <Field label="Hospital Name" value={hosp.name} onChange={(v) => sh('name', v)} required />
              </div>
              <Field label="Registration Number" value={hosp.regNo}    onChange={(v) => sh('regNo', v)} />
              <Field label="Phone Number"         value={hosp.phone}   onChange={(v) => sh('phone', v)} />
              <Field label="Email Address"        value={hosp.email}   onChange={(v) => sh('email', v)} type="email" />
              <Field label="Website"              value={hosp.website} onChange={(v) => sh('website', v)} />
              <div style={{ gridColumn:'1/-1' }}>
                <Field label="Address" value={hosp.address} onChange={(v) => sh('address', v)} rows={2} />
              </div>
            </div>
          </Card>

          {/* Financial */}
          <Card>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18, paddingBottom:12, borderBottom:`1px solid ${C.borderLt}` }}>
              <div style={{ width:36, height:36, borderRadius:8, background:`${C.success}15`, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Wallet size={18} color={C.success} />
              </div>
              <span style={{ fontSize:15, fontWeight:700, color:C.text }}>Financial Settings</span>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:13 }}>
              <Field label="Currency Symbol" value={hosp.currency} onChange={(v) => sh('currency', v)} placeholder="Rs." />
              <Field label="Default Tax Rate (%)" value={hosp.tax} onChange={(v) => sh('tax', v)} type="number" />
            </div>
          </Card>

          {/* Notification prefs */}
          <Card>
            <SectionTitle>Notification Preferences</SectionTitle>
            {[
              ['Email Appointment Reminders', true],
              ['SMS Alerts for Critical Patients', true],
              ['Low Stock Notifications', true],
              ['Lab Result Alerts', true],
              ['Billing Due Reminders', false],
            ].map(([label, def]) => {
              const [on, setOn] = useState(def);
              return (
                <div key={label} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 0', borderBottom:`1px solid ${C.borderLt}` }}>
                  <span style={{ fontSize:13, color:C.textMid }}>{label}</span>
                  <div
                    onClick={() => setOn((v) => !v)}
                    style={{
                      width:42, height:22, borderRadius:11, cursor:'pointer',
                      background: on ? C.primary : C.border,
                      position:'relative', transition:'background 0.2s',
                    }}
                  >
                    <div style={{
                      width:18, height:18, borderRadius:'50%', background:'#fff',
                      position:'absolute', top:2, left: on ? 22 : 2,
                      transition:'left 0.2s', boxShadow:'0 1px 4px rgba(0,0,0,0.2)',
                    }} />
                  </div>
                </div>
              );
            })}
          </Card>

          {/* Save */}
          <div style={{ display:'flex', gap:10, justifyContent:'flex-end' }}>
            <Btn variant="ghost" onClick={reset}>Reset to Default</Btn>
            <Btn variant="primary" icon={CheckCircle2} onClick={save}>Save All Settings</Btn>
          </div>
        </div>

        {/* Right — info panels */}
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          <Card>
            <SectionTitle>System Information</SectionTitle>
            {[
              ['System Version',  'HMS v1.0.0'],
              ['Build',           'Production'],
              ['Database',        'MongoDB Atlas'],
              ['Last Backup',     'May 09, 2025 — 3:00 AM'],
              ['Active Sessions', '4'],
              ['API Status',      '● Online'],
              ['Uptime',          '99.98%'],
            ].map(([k, v]) => (
              <div key={k} style={{ display:'flex', justifyContent:'space-between', padding:'7px 0', borderBottom:`1px solid ${C.borderLt}` }}>
                <span style={{ fontSize:12, color:C.textLight }}>{k}</span>
                <span style={{ fontSize:12, fontWeight:700, color:k==='API Status'?C.success:C.text }}>{v}</span>
              </div>
            ))}
          </Card>

          <Card>
            <SectionTitle>Access Roles</SectionTitle>
            {ROLE_LIST.map((r) => (
              <div key={r.key} style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 0', borderBottom:`1px solid ${C.borderLt}` }}>
                <r.Icon size={14} color={r.color} />
                <span style={{ fontSize:12, flex:1, color:C.textMid }}>{r.label}</span>
                <span style={{ fontSize:11, color:r.color, fontWeight:700, background:`${r.color}15`, padding:'2px 8px', borderRadius:20 }}>
                  Active
                </span>
              </div>
            ))}
          </Card>

          <Card>
            <SectionTitle>Demo Login Credentials</SectionTitle>
            {[
              ['Admin',      'admin123'],
              ['Doctor',     'doc123'],
              ['Reception',  'rec123'],
              ['Pharmacy',   'pharm123'],
              ['Lab Tech',   'lab123'],
            ].map(([role, pw]) => (
              <div key={role} style={{ display:'flex', justifyContent:'space-between', padding:'7px 0', borderBottom:`1px solid ${C.borderLt}` }}>
                <span style={{ fontSize:12, color:C.textMid }}>{role}</span>
                <code style={{ fontSize:11, background:C.bg, color:C.primary, padding:'2px 7px', borderRadius:5, fontWeight:700 }}>{pw}</code>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}
