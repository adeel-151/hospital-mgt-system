// ─────────────────────────────────────────────
//  CARENEXUS HMS — Patients Page
// ─────────────────────────────────────────────
import { useState, useMemo } from 'react';
import { UserPlus, Edit2, Trash2, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import { C } from '../constants/colors.js';
import { useStore } from '../store/useStore.js';
import { fmtDate, padId } from '../utils/helpers.js';
import {
  Card, PageHeader, SearchBar, Badge, Avatar, Table,
  Btn, Modal, Confirm, Field, FormFooter, SectionTitle,
} from '../components/shared/index.jsx';

const GENDERS  = ['Male','Female','Other'];
const BLOODS   = ['A+','A-','B+','B-','AB+','AB-','O+','O-'];
const STATUSES = ['Active','IPD','Critical','Discharged'];

function emptyForm(count) {
  return {
    id: `P${padId(count + 1)}`,
    name: '', age: '', gender: 'Male', phone: '',
    blood: 'A+', status: 'Active', address: '',
    allergy: 'None', doctor: '',
    emergency: '', lastVisit: new Date().toISOString().slice(0, 10),
  };
}

export default function Patients() {
  const { patients, doctors, addPatient, updatePatient, deletePatient } = useStore();
  const [search, setSearch]   = useState('');
  const [fStatus, setFStatus] = useState('');
  const [modal, setModal]     = useState(null); // null | 'add' | 'edit' | 'view'
  const [confirmId, setConfirmId] = useState(null);
  const [form, setForm]       = useState({});
  const sf = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const filtered = useMemo(() => patients.filter((p) => {
    const q = search.toLowerCase();
    const mQ = !q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.phone.includes(q);
    const mS = !fStatus || p.status === fStatus;
    return mQ && mS;
  }), [patients, search, fStatus]);

  const openAdd  = () => { setForm(emptyForm(patients.length)); setModal('add'); };
  const openEdit = (p) => { setForm({ ...p }); setModal('edit'); };
  const openView = (p) => { setForm({ ...p }); setModal('view'); };

  const save = () => {
    if (!form.name.trim() || !form.age || !form.phone.trim()) {
      toast.error('Name, Age and Phone are required.');
      return;
    }
    const patient = { ...form, age: Number(form.age) };
    if (modal === 'add') { addPatient(patient); toast.success('Patient registered!'); }
    else { updatePatient(patient); toast.success('Patient updated!'); }
    setModal(null);
  };

  const del = (id) => { deletePatient(id); toast.success('Patient deleted.'); };

  return (
    <div>
      <PageHeader
        title="Patient Management"
        sub={`${patients.length} registered patients`}
        action={<Btn variant="primary" icon={UserPlus} onClick={openAdd}>Add Patient</Btn>}
      />

      {/* Filters */}
      <Card style={{ marginBottom: 14 }} pad="12px 16px">
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <SearchBar value={search} onChange={setSearch} placeholder="Search by name, ID, phone…" />
          <select
            value={fStatus} onChange={(e) => setFStatus(e.target.value)}
            style={{ padding:'8px 12px', borderRadius:8, border:`1px solid ${C.border}`, fontSize:13, color:C.text, background:'#fff', outline:'none', fontFamily:'inherit' }}
          >
            <option value="">All Statuses</option>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <span style={{ fontSize: 11, color: C.textLight }}>{filtered.length} result(s)</span>
          {fStatus && (
            <Btn size="sm" variant="ghost" onClick={() => setFStatus('')}>✕ Clear filter</Btn>
          )}
        </div>
      </Card>

      {/* Summary chips */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10, marginBottom: 14 }}>
        {STATUSES.map((s) => (
          <div
            key={s}
            onClick={() => setFStatus(fStatus === s ? '' : s)}
            style={{
              background: fStatus === s ? `${C.primary}15` : C.card,
              border: `1px solid ${fStatus === s ? C.primary : C.borderLt}`,
              borderRadius: 10, padding: '10px 14px', cursor: 'pointer', transition: 'all 0.15s',
            }}
          >
            <div style={{ fontSize: 10, color: C.textLight, textTransform: 'uppercase', fontWeight: 700 }}>{s}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: fStatus === s ? C.primary : C.text, marginTop: 3 }}>
              {patients.filter((p) => p.status === s).length}
            </div>
          </div>
        ))}
      </div>

      <Card pad="0">
        <div style={{ padding: '14px 18px', borderBottom: `1px solid ${C.borderLt}` }}>
          <SectionTitle>Patient Records</SectionTitle>
        </div>
        <Table
          cols={[
            { key:'id',        label:'ID',         render:(r) => <span style={{ fontFamily:'monospace', fontSize:11, color:C.primary, fontWeight:700 }}>{r.id}</span> },
            { key:'name',      label:'Name',       render:(r) => <div style={{ display:'flex', alignItems:'center', gap:9 }}><Avatar name={r.name} size={30}/><div><div style={{ fontWeight:700, fontSize:12 }}>{r.name}</div><div style={{ fontSize:11, color:C.textLight }}>{r.phone}</div></div></div> },
            { key:'age',       label:'Age/Sex',    render:(r) => `${r.age} / ${r.gender[0]}` },
            { key:'blood',     label:'Blood',      render:(r) => <span style={{ fontWeight:700, color:C.primary }}>{r.blood}</span> },
            { key:'allergy',   label:'Allergy',    render:(r) => <span style={{ fontSize:12 }}>{r.allergy}</span> },
            { key:'status',    label:'Status',     render:(r) => <Badge label={r.status} /> },
            { key:'lastVisit', label:'Last Visit', render:(r) => fmtDate(r.lastVisit) },
            { key:'actions',   label:'',           render:(r) => (
              <div style={{ display:'flex', gap:5 }}>
                <Btn size="sm" variant="ghost" icon={Eye}    onClick={() => openView(r)} />
                <Btn size="sm" variant="ghost" icon={Edit2}  onClick={() => openEdit(r)} />
                <Btn size="sm" variant="ghost" icon={Trash2} onClick={() => setConfirmId(r.id)} style={{ color:C.danger }} />
              </div>
            )},
          ]}
          rows={filtered}
          emptyMsg="No patients found."
        />
      </Card>

      {/* Add / Edit Modal */}
      <Modal
        open={modal === 'add' || modal === 'edit'}
        onClose={() => setModal(null)}
        title={modal === 'add' ? 'Register New Patient' : 'Edit Patient'}
        width={600}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 13 }}>
          <div style={{ gridColumn: '1/-1' }}>
            <Field label="Full Name" value={form.name||''} onChange={(v)=>sf('name',v)} placeholder="Patient full name" required />
          </div>
          <Field label="Age (years)"   value={String(form.age||'')}    onChange={(v)=>sf('age',v)}    type="number" required />
          <Field label="Gender"        value={form.gender||''}   onChange={(v)=>sf('gender',v)}  options={GENDERS} required />
          <Field label="Phone Number"  value={form.phone||''}    onChange={(v)=>sf('phone',v)}   placeholder="+92-300-0000000" required />
          <Field label="Blood Group"   value={form.blood||''}    onChange={(v)=>sf('blood',v)}   options={BLOODS} required />
          <div style={{ gridColumn: '1/-1' }}>
            <Field label="Address" value={form.address||''} onChange={(v)=>sf('address',v)} placeholder="Full address" />
          </div>
          <Field label="Known Allergy"    value={form.allergy||''} onChange={(v)=>sf('allergy',v)} placeholder="None / Penicillin…" />
          <Field label="Status"           value={form.status||''}  onChange={(v)=>sf('status',v)}  options={STATUSES} required />
          <div style={{ gridColumn: '1/-1' }}>
            <Field label="Emergency Contact" value={form.emergency||''} onChange={(v)=>sf('emergency',v)} placeholder="Name & phone" />
          </div>
          <div style={{ gridColumn: '1/-1' }}>
            <Field label="Assigned Doctor" value={form.doctor||''} onChange={(v)=>sf('doctor',v)} options={doctors.map((d)=>d.name)} />
          </div>
          <Field label="Last Visit Date" value={form.lastVisit||''} onChange={(v)=>sf('lastVisit',v)} type="date" />
        </div>
        <FormFooter
          onCancel={() => setModal(null)}
          onSave={save}
          saveLabel={modal === 'add' ? 'Register Patient' : 'Save Changes'}
        />
      </Modal>

      {/* View Modal */}
      <Modal open={modal === 'view'} onClose={() => setModal(null)} title="Patient Details" width={500}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Avatar name={form.name||''} size={56} />
            <div>
              <div style={{ fontSize: 18, fontWeight: 800, color: C.text }}>{form.name}</div>
              <div style={{ fontSize: 13, color: C.textLight }}>{form.id} · {form.gender} · {form.age} yrs</div>
              <Badge label={form.status} />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[
              ['Phone', form.phone], ['Blood Group', form.blood],
              ['Address', form.address], ['Allergy', form.allergy],
              ['Doctor', form.doctor], ['Emergency', form.emergency],
              ['Last Visit', fmtDate(form.lastVisit)],
            ].map(([k, v]) => (
              <div key={k} style={{ background: C.bg, borderRadius: 8, padding: '10px 12px' }}>
                <div style={{ fontSize: 10, color: C.textLight, textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.5px' }}>{k}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginTop: 3 }}>{v || '—'}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <Btn variant="ghost" onClick={() => setModal(null)}>Close</Btn>
            <Btn variant="primary" icon={Edit2} onClick={() => setModal('edit')}>Edit</Btn>
          </div>
        </div>
      </Modal>

      <Confirm
        open={!!confirmId}
        onClose={() => setConfirmId(null)}
        onConfirm={() => del(confirmId)}
        message="Delete this patient record? This action cannot be undone."
      />
    </div>
  );
}
