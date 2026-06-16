// ─────────────────────────────────────────────
//  CARENEXUS HMS — Wards & Beds Page
// ─────────────────────────────────────────────
import { useState } from 'react';
import { UserPlus, X, BedDouble, Users, CheckCircle2, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';
import { C } from '../constants/colors.js';
import { useStore } from '../store/useStore.js';
import { fmtDate } from '../utils/helpers.js';
import {
  Card, PageHeader, Btn, Modal, Field, FormFooter, SectionTitle, StatCard,
} from '../components/shared/index.jsx';

const STATUS_COLOR = { Available: C.success, Occupied: C.danger, Maintenance: C.warning };
const STATUS_BG    = { Available: C.successBg, Occupied: C.dangerBg, Maintenance: C.warningBg };

export default function Wards() {
  const { beds, patients, assignBed, dischargeBed } = useStore();
  const [selBed, setSelBed]         = useState(null);
  const [assignModal, setAssignModal] = useState(null);
  const [assignPat, setAssignPat]   = useState('');

  const wards    = [...new Set(beds.map((b) => b.ward))];
  const occupied = beds.filter((b) => b.status === 'Occupied').length;
  const available = beds.filter((b) => b.status === 'Available').length;
  const maintenance = beds.filter((b) => b.status === 'Maintenance').length;

  const doAssign = () => {
    if (!assignPat) { toast.error('Select a patient first.'); return; }
    const today = new Date().toISOString().slice(0, 10);
    assignBed(assignModal.id, assignPat, today);
    toast.success(`${assignPat} assigned to bed ${assignModal.id}`);
    setAssignModal(null);
    setAssignPat('');
    setSelBed(null);
  };

  const doDischarge = (bedId, patientName) => {
    dischargeBed(bedId);
    toast.success(`${patientName} discharged from bed ${bedId}`);
    setSelBed(null);
  };

  const wardColors = { ICU:'#DC2626', General:'#0A6E6E', Private:'#7C3AED', 'Semi-Pvt':'#2563EB' };

  return (
    <div>
      <PageHeader title="Ward & Bed Management" sub="Monitor bed availability and patient admissions" />

      {/* KPI */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:14, marginBottom:18 }}>
        <StatCard label="Total Beds"   value={String(beds.length)} icon={BedDouble}      color={C.primary} />
        <StatCard label="Occupied"     value={String(occupied)}    icon={Users}           color={C.danger}   sub={`${Math.round(occupied/beds.length*100)}% occupancy`} />
        <StatCard label="Available"    value={String(available)}   icon={CheckCircle2}    color={C.success}  sub="ready for admission" />
        <StatCard label="Maintenance"  value={String(maintenance)} icon={AlertTriangle}   color={C.warning} />
      </div>

      {/* Occupancy bar */}
      <Card style={{ marginBottom:16 }} pad="16px 20px">
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 }}>
          <span style={{ fontWeight:700, fontSize:13, color:C.text }}>Overall Bed Occupancy</span>
          <span style={{ fontWeight:800, fontSize:16, color:C.primary }}>{Math.round(occupied/beds.length*100)}%</span>
        </div>
        <div style={{ height:8, background:C.borderLt, borderRadius:4 }}>
          <div style={{ height:8, borderRadius:4, background:`linear-gradient(90deg,${C.primary},${C.primaryH})`, width:`${(occupied/beds.length)*100}%`, transition:'width 0.5s ease' }} />
        </div>
        <div style={{ display:'flex', gap:20, marginTop:10 }}>
          {[['Occupied',occupied,C.danger],['Available',available,C.success],['Maintenance',maintenance,C.warning]].map(([k,v,c])=>(
            <div key={k} style={{ display:'flex', alignItems:'center', gap:6, fontSize:12 }}>
              <div style={{ width:8, height:8, borderRadius:2, background:c }} />
              <span style={{ color:C.textMid }}>{k}: <strong style={{ color:C.text }}>{v}</strong></span>
            </div>
          ))}
        </div>
      </Card>

      {/* Ward grids */}
      {wards.map((ward) => {
        const wardBeds = beds.filter((b) => b.ward === ward);
        const wOccupied = wardBeds.filter((b) => b.status === 'Occupied').length;
        const wColor = wardColors[ward] || C.primary;

        return (
          <Card key={ward} style={{ marginBottom:14 }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
              <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                <div style={{ width:6, height:36, borderRadius:3, background:wColor }} />
                <div>
                  <div style={{ fontWeight:800, fontSize:15, color:C.text }}>{ward} Ward</div>
                  <div style={{ fontSize:11, color:C.textLight }}>{wOccupied}/{wardBeds.length} occupied</div>
                </div>
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                <div style={{ height:6, width:100, background:C.borderLt, borderRadius:3 }}>
                  <div style={{ height:6, borderRadius:3, background:wColor, width:`${(wOccupied/wardBeds.length)*100}%`, transition:'width 0.4s' }} />
                </div>
                <span style={{ fontSize:12, fontWeight:700, color:wColor }}>{Math.round(wOccupied/wardBeds.length*100)}%</span>
              </div>
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(155px,1fr))', gap:9 }}>
              {wardBeds.map((bed) => {
                const selected = selBed?.id === bed.id;
                return (
                  <div
                    key={bed.id}
                    onClick={() => setSelBed(selected ? null : bed)}
                    style={{
                      borderRadius:9, padding:'12px 13px',
                      background: STATUS_BG[bed.status],
                      border:`2px solid ${selected ? STATUS_COLOR[bed.status] : STATUS_BG[bed.status]}`,
                      cursor:'pointer', transition:'all 0.15s',
                      boxShadow: selected ? `0 0 0 3px ${STATUS_COLOR[bed.status]}30` : 'none',
                    }}
                  >
                    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                      <div style={{ fontWeight:800, fontSize:13, color:C.text }}>{bed.id}</div>
                      <div style={{ width:8, height:8, borderRadius:'50%', background:STATUS_COLOR[bed.status] }} />
                    </div>
                    <div style={{ fontSize:10, color:STATUS_COLOR[bed.status], fontWeight:700, marginTop:4, textTransform:'uppercase', letterSpacing:'0.5px' }}>
                      {bed.status}
                    </div>
                    {bed.patient && (
                      <div style={{ fontSize:11, color:C.textMid, marginTop:6, fontWeight:600, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
                        {bed.patient}
                      </div>
                    )}
                    {bed.since && (
                      <div style={{ fontSize:10, color:C.textLight, marginTop:2 }}>Since {fmtDate(bed.since)}</div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Selected bed actions */}
            {selBed && beds.find((b) => b.id === selBed.id)?.ward === ward && (
              <div style={{ marginTop:12, padding:'12px 14px', background:`${C.primary}0D`, borderRadius:8, border:`1px solid ${C.borderLt}`, display:'flex', alignItems:'center', gap:12, flexWrap:'wrap' }}>
                <span style={{ fontSize:13, fontWeight:700, color:C.text }}>Bed {selBed.id}</span>

                {selBed.status === 'Available' && (
                  <Btn size="sm" variant="primary" icon={UserPlus} onClick={() => setAssignModal(selBed)}>
                    Assign Patient
                  </Btn>
                )}

                {selBed.status === 'Occupied' && (
                  <>
                    <span style={{ fontSize:12, color:C.textMid }}>
                      Patient: <strong>{selBed.patient}</strong> · Since: {fmtDate(selBed.since)}
                    </span>
                    <Btn size="sm" variant="danger" onClick={() => doDischarge(selBed.id, selBed.patient)}>
                      Discharge Patient
                    </Btn>
                  </>
                )}

                {selBed.status === 'Maintenance' && (
                  <span style={{ fontSize:12, color:C.warning, fontWeight:600 }}>🔧 Under maintenance</span>
                )}

                <Btn size="sm" variant="ghost" icon={X} onClick={() => setSelBed(null)}>Deselect</Btn>
              </div>
            )}
          </Card>
        );
      })}

      {/* Assign Modal */}
      <Modal open={!!assignModal} onClose={() => { setAssignModal(null); setAssignPat(''); }} title={`Assign Patient → Bed ${assignModal?.id}`} width={400}>
        <div style={{ marginBottom:16 }}>
          <Field
            label="Select Patient"
            value={assignPat}
            onChange={setAssignPat}
            options={patients.filter((p) => p.status !== 'IPD').map((p) => ({ value: p.name, label: `${p.name} (${p.id}) — ${p.blood}` }))}
            required
          />
        </div>
        <div style={{ background:C.bg, borderRadius:8, padding:'10px 12px', marginBottom:16, fontSize:12, color:C.textMid }}>
          📋 Ward: <strong>{assignModal?.ward}</strong> · Bed: <strong>{assignModal?.id}</strong>
        </div>
        <FormFooter onCancel={() => { setAssignModal(null); setAssignPat(''); }} onSave={doAssign} saveLabel="Assign Bed" />
      </Modal>
    </div>
  );
}
